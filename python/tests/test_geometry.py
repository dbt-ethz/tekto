"""What the package takes for a mesh, a line, a colour. The library objects are stand-ins that
have the members tekto uses: neither Rhino, COMPAS nor trimesh is needed to run these."""

import base64
import unittest
from array import array

from tekto import _geometry as geo

V = [(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)]


def floats(b64):
    return list(array("d", base64.b64decode(b64)))


def ints(b64):
    return list(array("I", base64.b64decode(b64)))


class Faces(list):
    """Rhino's MeshFaceList: four indices per face, a triangle repeats its last."""

    def ToIntArray(self, as_triangles):
        assert as_triangles is False
        return [i for f in self for i in (f if len(f) == 4 else f + f[-1:])]


class Vertices:
    """Rhino's MeshVertexList, in single or double precision."""

    def __init__(self, pts, double):
        self.pts, self.UseDoublePrecisionVertices, self.Count = pts, double, len(pts)

    def ToFloatArray(self):
        assert not self.UseDoublePrecisionVertices
        return [float(c) for p in self.pts for c in p]

    def Point3dAt(self, i):
        return Point(*self.pts[i])


class Point:
    def __init__(self, X, Y, Z):
        self.X, self.Y, self.Z = X, Y, Z


class Obj:
    def __init__(self, **members):
        self.__dict__.update(members)


class MeshTest(unittest.TestCase):
    def test_lists(self):
        r, n = geo.mesh_record(V, [[0, 1, 2], [0, 2, 3]])
        self.assertEqual((n, r["corners"], ints(r["faces"])), (4, 3, [0, 1, 2, 0, 2, 3]))
        self.assertEqual(floats(r["positions"]), [0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0])

    def test_quads_and_mixed_faces(self):
        self.assertEqual(geo.mesh_record(V, [(0, 1, 2, 3)])[0]["corners"], 4)
        r, _ = geo.mesh_record(V + [(2, 2, 0)], [(0, 1, 2, 3), (2, 4, 3)])
        self.assertEqual((ints(r["corners"]), ints(r["faces"])), ([4, 3], [0, 1, 2, 3, 2, 4, 3]))

    def test_compas(self):
        mesh = Obj(to_vertices_and_faces=lambda: (V, [[0, 1, 2, 3]]))
        self.assertEqual(geo.mesh_record(mesh)[0], geo.mesh_record(V, [[0, 1, 2, 3]])[0])

    def test_trimesh(self):
        mesh = Obj(vertices=V, faces=[[0, 1, 2]])
        self.assertEqual(geo.mesh_record(mesh)[0], geo.mesh_record(V, [[0, 1, 2]])[0])

    def test_rhino(self):
        faces = Faces([[0, 1, 2, 3], [0, 1, 2]])
        want = geo.mesh_record(V, [[0, 1, 2, 3], [0, 1, 2]])[0]
        for double in (False, True):
            self.assertEqual(geo.mesh_record(Obj(Vertices=Vertices(V, double), Faces=faces))[0], want)
        with self.assertRaisesRegex(TypeError, "CreateFromBrep"):
            geo.mesh_record(Obj(Vertices=[], Faces=[]))

    def test_errors_name_what_is_wrong(self):
        with self.assertRaisesRegex(ValueError, "names vertex 7, the mesh has 4"):
            geo.mesh_record(V, [[0, 1, 7]])
        with self.assertRaisesRegex(ValueError, "names vertex -1"):
            geo.mesh_record(V, [[0, 1, -1]])
        with self.assertRaisesRegex(ValueError, "face 1 has 2 corners"):
            geo.mesh_record(V, [[0, 1, 2], [0, 1]])
        with self.assertRaisesRegex(ValueError, "point 1 is not a finite"):
            geo.mesh_record([(0, 0, 0), (float("nan"), 0, 0), (1, 1, 1)], [[0, 1, 2]])
        with self.assertRaisesRegex(TypeError, "got int"):
            geo.mesh_record(3)

    def test_no_faces(self):
        r, n = geo.mesh_record([], [])
        self.assertEqual((n, r["faces"], r["corners"]), (0, "", 3))


class PointsAndColours(unittest.TestCase):
    def test_points(self):
        want = [1, 2, 3, 4, 5, 0]
        for pts in ([(1, 2, 3), (4, 5)], [Point(1, 2, 3), Point(4, 5, 0)], [Obj(x=1, y=2, z=3), Obj(x=4, y=5)]):
            self.assertEqual(floats(geo.coordinates(pts)[0]), want)

    def test_polylines(self):
        self.assertEqual(geo.polyline_points(V), V)
        self.assertEqual(geo.polyline_points(Obj(points=V)), V)

        class PolylineCurve:
            def GetLength(self):
                return 4.0

            def ToPolyline(self):
                return V

        class NurbsCurve(PolylineCurve):
            def ToPolyline(self, *tolerances):
                assert len(tolerances) == 4
                return PolylineCurve()

        self.assertEqual(geo.polyline_points(PolylineCurve()), V)
        self.assertEqual(geo.polyline_points(NurbsCurve()), V)

    def test_colours(self):
        for c in ("#ff8000", (255, 128, 0), (1.0, 0.5, 0.0), Obj(R=255, G=128, B=0), Obj(r=1.0, g=0.5, b=0.0)):
            self.assertEqual(geo._rgba(c), (255, 128, 0, 255))
        self.assertEqual(geo.css_colour((255, 128, 0)), "#ff8000")
        self.assertEqual(base64.b64decode(geo.vertex_colours(["#f00", (0, 0, 255, 9)], 2)), bytes([255, 0, 0, 255, 0, 0, 255, 9]))
        with self.assertRaisesRegex(ValueError, "1 colours for 2 vertices"):
            geo.vertex_colours(["#ff0000"], 2)
        with self.assertRaisesRegex(ValueError, "0-255"):
            geo._rgba((300, 0, 0))


try:
    import numpy as np
except ImportError:
    np = None


@unittest.skipIf(np is None, "numpy is not installed")
class NumpyTest(unittest.TestCase):
    def test_the_same_records_as_from_lists(self):
        for dtype in ("f8", "f4", "i4"):
            for faces in ([[0, 1, 2], [0, 2, 3]], [[0, 1, 2, 3]]):
                self.assertEqual(geo.mesh_record(np.array(V, dtype), np.array(faces))[0], geo.mesh_record(V, faces)[0])
        self.assertEqual(geo.coordinates(np.array([[1, 2], [3, 4]])), geo.coordinates([(1, 2), (3, 4)]))
        # a view that is not contiguous in memory
        self.assertEqual(geo.coordinates(np.array(V, "f8").T.copy().T), geo.coordinates(V))

    def test_checks(self):
        with self.assertRaisesRegex(ValueError, "names vertex -1"):
            geo.mesh_record(np.array(V), np.array([[0, 1, -1]]))
        with self.assertRaisesRegex(ValueError, r"shape \(n, 3\)"):
            geo.coordinates(np.zeros(6))

    def test_colours(self):
        rgb = [[255, 0, 0], [0, 128, 0]]
        want = geo.vertex_colours(rgb, 2)
        self.assertEqual(geo.vertex_colours(np.array(rgb), 2), want)
        self.assertEqual(geo.vertex_colours(np.array(rgb) / 255, 2), want)
