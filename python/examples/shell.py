"""A shell on four corners, shaped by the sliders it puts into the page.

    npm run playground                                 # in a clone of tekto
    open http://localhost:5173/testbench.html?page=python
    python3 python/examples/shell.py                   # Ctrl-C ends it
"""

import math

import tekto


def shell(span, rise, n):
    """A square grid of quads, highest in the middle, its edges arched."""
    vertices, faces = [], []
    for j in range(n + 1):
        for i in range(n + 1):
            u, v = i / n * 2 - 1, j / n * 2 - 1  # -1 … 1
            z = rise * (math.cos(u * math.pi / 2) + math.cos(v * math.pi / 2)) / 2
            vertices.append((u * span / 2, v * span / 2, z))
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i
            faces.append((a, a + 1, a + n + 2, a + n + 1))
    return vertices, faces


def height_colours(vertices):
    """Low is blue, high is orange."""
    top = max(z for _, _, z in vertices) or 1.0
    low, high = (0.25, 0.45, 0.75), (0.95, 0.6, 0.3)
    return [[a + (b - a) * z / top for a, b in zip(low, high)] for _, _, z in vertices]


view = tekto.connect()
view.slider("Span", 4, 20, 10)
view.slider("Rise", 0.5, 8, 3)
view.slider("Divisions", 4, 40, 16, step=1)
view.toggle("Colour by height", True)

for p in view.changes():
    n = p["Divisions"]
    v, f = shell(p["Span"], p["Rise"], n)
    view.mesh("shell", v, f, color="#c9b79c", colors=height_colours(v) if p["Colour by height"] else None)
    view.polyline("edge", v[: n + 1], color="#ffffff")
    view.points("supports", [v[0], v[n], v[-1], v[-n - 1]], size=0.15)
    print("span %.1f, rise %.1f: %d faces" % (p["Span"], p["Rise"], len(f)))
