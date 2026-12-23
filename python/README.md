# tekto for Python

Show a script's meshes, lines and points in a live [tekto](https://github.com/dbt-ethz/tekto) view in the browser, and read its sliders back. Python 3.9 or newer, no dependencies; takes lists, numpy arrays, COMPAS and trimesh meshes and `Rhino.Geometry.Mesh`.

```bash
pip install "git+https://github.com/dbt-ethz/tekto#subdirectory=python"
```

```python
import tekto

view = tekto.connect()                       # a tekto dev server, e.g. `npm run playground` → ?page=python
view.slider("Height", 1, 10, 3)
for p in view.changes():                     # now, and whenever the slider moves
    h = p["Height"]
    view.mesh("roof", [(0, 0, 0), (4, 0, 0), (4, 4, 0), (0, 4, 0), (2, 2, h)],
              [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], color="#c9b79c")
```

Everything else, and the few lines the page needs, is in the [documentation](https://dbt-ethz.github.io/tekto/collaboration/python). A longer example: [examples/shell.py](examples/shell.py).

Tests, from this folder: `python3 -m unittest discover -s tests -t .`
