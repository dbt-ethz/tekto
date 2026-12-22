# Saved views

A view is plain data: where the camera stands and how the model is drawn. `viewState()` reads it and `setViewState()` puts it back, so a view can be kept with the model, shared with another window or handed to an agent.

```ts
import { Doc, appShell, type ViewState } from "tekto";

const app = appShell({ title: "Views", params: {} });
const doc = new Doc<{ views: ViewState }>({ name: "views" });

// keep the view the person is looking at
doc.add("views", app.renderer.viewState(), { id: "entrance" });

// later, or in someone else's window: go back to it
app.renderer.setViewState(doc.get("views", "entrance")!, { animate: true });

// only a part: the rest of the view stays as it is
app.renderer.setViewState({ renderMode: "hiddenline", section: { axis: "z", at: 0.4 } });
```

## What to know

- A `ViewState` holds the camera, render mode, lighting, sun, daylight, sky, ambient occlusion, section and overlays. It is JSON all the way down: `JSON.stringify` it, store it in a [`Doc`](/buildings/doc), send it.
- The camera alone is `cameraState()` and `setCameraState()`. Its `height` is how much of the world the view shows at its target: in an orthographic view that is the zoom, so a plan comes back at the same size.
- `setViewState` and `setCameraState` change only what the state names. `animate: true` moves the camera there; it jumps when the projection or the up direction changes.
- A view from inside (`walkTo`) comes back as one: the next named view or fit gives the outside lens back.
- The sun is stored as it was set: a named sun, a date and a place, or a direction.
- A sky of your own (an image or an .hdr) is named `"custom"` and is not in the data; `setViewState` leaves the sky that is up alone for it.
- `ViewState` and `CameraState` are types of `tekto/core`: a script or an agent in Node can read and write a saved view without a browser.
