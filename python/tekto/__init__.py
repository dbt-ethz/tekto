"""tekto: show a Python script's geometry in a live tekto view, and read its sliders back.

    import tekto

    view = tekto.connect()                              # the tekto dev server on this machine
    view.slider("Radius", 0.5, 5, 2)
    for values in view.changes():                       # now, and whenever a slider moves
        v, f = my_mesh(values["Radius"])
        view.mesh("roof", v, f, color="#c9b79c")        # the same name again replaces it

Standard library only. It joins the document the browser shows (`bindScript` in tekto), so
whoever has that page open sees it.
"""

from ._view import TektoError, View, connect

__all__ = ["connect", "View", "TektoError"]
__version__ = "0.1.0"
