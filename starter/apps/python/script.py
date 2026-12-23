"""A vault, shaped by the sliders it puts into the page. Your own calculation goes in its place.

    pip install "git+https://github.com/dbt-ethz/tekto#subdirectory=python"
    npm run dev                        # and open http://localhost:5173/apps/python/
    python3 apps/python/script.py      # Ctrl-C ends it
"""

import math

import tekto


def vault(span, length, rise, n):
    """Points across and along, and four corners per face."""
    points = [
        (span * (i / n - 0.5), length * (j / n - 0.5), rise * math.sin(math.pi * i / n))
        for j in range(n + 1)
        for i in range(n + 1)
    ]
    faces = [
        (a, a + 1, a + n + 2, a + n + 1)
        for j in range(n)
        for a in range(j * (n + 1), j * (n + 1) + n)
    ]
    return points, faces


view = tekto.connect()  # another port: tekto.connect("http://localhost:5174")
view.slider("Span", 4, 20, 10)
view.slider("Rise", 0.5, 8, 3)
view.slider("Divisions", 4, 40, 16, step=1)

for p in view.changes():  # now, and again whenever a slider moves
    points, faces = vault(p["Span"], 12, p["Rise"], p["Divisions"])
    view.mesh("vault", points, faces, color="#c9b79c")
    print("%d faces" % len(faces))
