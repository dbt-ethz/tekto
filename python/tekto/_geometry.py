"""Geometry as other libraries hold it -> the arrays a tekto record carries.

Nothing is imported: a COMPAS mesh, a trimesh, a Rhino mesh, a numpy array and a plain list
are told apart by what they can do.
"""

import base64
import math
import sys
from array import array
from numbers import Integral, Real

_U32 = "I" if array("I").itemsize == 4 else "L"


def _b64(data):
    if isinstance(data, array):
        if sys.byteorder == "big":
            data = array(data.typecode, data)
            data.byteswap()
        data = data.tobytes()
    return base64.b64encode(data).decode("ascii")


def _is_numpy(a):
    return hasattr(a, "astype") and hasattr(a, "shape")


def _xyz(p):
    """One point: a sequence of three (or two: z = 0), or an object with x, y, z or X, Y, Z."""
    if hasattr(p, "X") and hasattr(p, "Y"):  # Rhino Point3d, Point3f, Vector3d
        return float(p.X), float(p.Y), float(getattr(p, "Z", 0.0))
    if hasattr(p, "x") and hasattr(p, "y"):  # COMPAS, shapely
        return float(p.x), float(p.y), float(getattr(p, "z", 0.0))
    if len(p) == 2:
        return float(p[0]), float(p[1]), 0.0
    if len(p) != 3:
        raise ValueError("a point has 2 or 3 coordinates, got %d" % len(p))
    return float(p[0]), float(p[1]), float(p[2])


def coordinates(pts):
    """Points -> (base64 of float64 x, y, z; how many)."""
    if _is_numpy(pts):
        if len(pts.shape) != 2 or pts.shape[1] not in (2, 3):
            raise ValueError("points as an array have the shape (n, 3), got %s" % (tuple(pts.shape),))
        if pts.shape[1] == 3:
            data = array("d")
            data.frombytes(pts.astype("=f8").tobytes())
        else:
            data = array("d", [c for x, y in pts.tolist() for c in (x, y, 0.0)])
    elif hasattr(pts, "ToFloatArray"):  # Rhino MeshVertexList
        if getattr(pts, "UseDoublePrecisionVertices", False):
            data = array("d", [c for i in range(pts.Count) for c in _xyz(pts.Point3dAt(i))])
        else:
            data = array("d", pts.ToFloatArray())
    else:
        data = array("d")
        for p in pts:
            data.extend(_xyz(p))
    if not math.isfinite(sum(data)):
        for i, c in enumerate(data):
            if not math.isfinite(c):
                raise ValueError("point %d is not a finite position: %r" % (i // 3, tuple(data[i // 3 * 3:i // 3 * 3 + 3])))
    return _b64(data), len(data) // 3


def _faces(faces):
    """Faces -> (vertex indices one face after the other; 3, 4, … or the corners of each face)."""
    if _is_numpy(faces) and len(faces.shape) == 2:
        if faces.shape[1] < 3:
            raise ValueError("faces as an array have the shape (n, 3) or (n, 4), got %s" % (tuple(faces.shape),))
        if faces.size and int(faces.min()) < 0:
            raise ValueError("a face names vertex %d" % int(faces.min()))
        flat = array(_U32)
        flat.frombytes(faces.astype("=u4").tobytes())
        return flat, int(faces.shape[1])
    if hasattr(faces, "ToIntArray"):  # Rhino MeshFaceList: four per face, a triangle repeats its last
        quads = faces.ToIntArray(False)
        faces = [q[:3] if q[2] == q[3] else q for q in zip(*[iter(quads)] * 4)]
    flat, sizes = array("q"), array(_U32)
    for k, f in enumerate(faces):
        if len(f) < 3:
            raise ValueError("face %d has %d corners, a face needs 3" % (k, len(f)))
        flat.extend(int(i) for i in f)
        sizes.append(len(f))
    if flat and min(flat) < 0:
        raise ValueError("a face names vertex %d" % min(flat))
    same = len(set(sizes)) <= 1
    return array(_U32, flat), (sizes[0] if sizes else 3) if same else sizes


def _parts(mesh):
    """The vertices and faces of a mesh object."""
    if hasattr(mesh, "to_vertices_and_faces"):  # COMPAS
        return mesh.to_vertices_and_faces()
    if hasattr(mesh, "Vertices") and hasattr(mesh, "Faces"):  # Rhino.Geometry.Mesh
        if not hasattr(mesh.Faces, "ToIntArray"):
            raise TypeError("a Rhino Brep is not a mesh yet: Rhino.Geometry.Mesh.CreateFromBrep(brep, parameters)")
        return mesh.Vertices, mesh.Faces
    if hasattr(mesh, "vertices") and hasattr(mesh, "faces") and not callable(mesh.vertices):  # trimesh, pymeshlab …
        return mesh.vertices, mesh.faces
    raise TypeError(
        "a mesh is vertices and faces, a COMPAS mesh, a trimesh or a Rhino.Geometry.Mesh, got %s" % type(mesh).__name__
    )


def mesh_record(vertices, faces=None):
    """A mesh, as an object or as vertices and faces -> its record and its vertex count."""
    if faces is None:
        vertices, faces = _parts(vertices)
    positions, n = coordinates(vertices)
    flat, corners = _faces(faces)
    if flat and max(flat) >= n:
        raise ValueError("a face names vertex %d, the mesh has %d (counted from 0)" % (max(flat), n))
    record = {"type": "mesh", "positions": positions, "faces": _b64(flat)}
    record["corners"] = corners if isinstance(corners, int) else _b64(corners)
    return record, n


def polyline_points(line):
    """The points of a polyline: a list of them, a COMPAS polyline, or a Rhino curve."""
    if hasattr(line, "GetLength") and hasattr(line, "ToPolyline"):  # a Rhino curve that is not a list of points
        if type(line).__name__ != "PolylineCurve":
            # no segment further from the curve than 1/10 000 of its length, none turning more than 3 degrees
            line = line.ToPolyline(line.GetLength() / 10000.0, math.radians(3), 0.0, 0.0)
        line = line.ToPolyline() if line is not None else None
        if line is None:
            raise ValueError("Rhino could not make a polyline of this curve")
        return line
    if hasattr(line, "points") and not callable(line.points):  # COMPAS Polyline
        return line.points
    return line


def _rgba(c):
    """A colour as four bytes. Whole numbers are 0-255, fractions 0-1."""
    if isinstance(c, str):
        h = c.lstrip("#")
        if len(h) == 3:
            h = "".join(x * 2 for x in h)
        if len(h) != 6:
            raise ValueError('a colour is "#rrggbb" or (r, g, b), got %r' % c)
        return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 255
    if hasattr(c, "R") and hasattr(c, "G"):  # System.Drawing.Color
        return int(c.R), int(c.G), int(c.B), int(getattr(c, "A", 255))
    if hasattr(c, "r") and hasattr(c, "g"):  # COMPAS Color, 0-1
        c = (float(c.r), float(c.g), float(c.b))
    c = list(c)
    if len(c) not in (3, 4) or not all(isinstance(x, Real) for x in c):
        raise ValueError('a colour is "#rrggbb" or (r, g, b), got %r' % (c,))
    if not all(isinstance(x, Integral) for x in c):
        c = [round(float(x) * 255) for x in c]
    if min(c) < 0 or max(c) > 255:
        raise ValueError("a colour's numbers are whole, 0-255, or fractions, 0-1, got %r" % (c,))
    return tuple(int(x) for x in c) if len(c) == 4 else (int(c[0]), int(c[1]), int(c[2]), 255)


def css_colour(c):
    return c if isinstance(c, str) else "#%02x%02x%02x" % _rgba(c)[:3]


def vertex_colours(colours, n):
    """One colour per vertex -> base64 of r, g, b, a bytes."""
    if _is_numpy(colours):
        if len(colours.shape) != 2 or colours.shape[1] not in (3, 4):
            raise ValueError("colours as an array have the shape (n, 3) or (n, 4), got %s" % (tuple(colours.shape),))
        if colours.dtype.kind == "f":
            colours = (colours * 255).round()
        raw, k = colours.clip(0, 255).astype("u1").tobytes(), colours.shape[1]
        data = bytearray(b"\xff") * (len(raw) // k * 4)
        for i in range(k):
            data[i::4] = raw[i::k]
    else:
        data = bytearray()
        for c in colours:
            data.extend(_rgba(c))
    if len(data) != n * 4:
        raise ValueError("%d colours for %d vertices" % (len(data) // 4, n))
    return _b64(bytes(data))
