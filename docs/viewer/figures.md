# Figures

<Live page="figures" label="Figures" />

People give a model its scale, and in a shared view they show where the others are. tekto has one abstract figure in one colour, jointed like a lay figure, which stands and walks. It comes in two forms: a **mesh** for a still person in a scene, a drawing or an export, and a **`Figure`** for people who move in a 3D view.

```ts
import { appShell, Figure, figureMesh } from "tekto";

const app = appShell({ container: document.getElementById("app")!, title: "People", params: {} });

// A still person is a mesh like any other: Z up, metres, feet on the ground at `at`.
app.scene.addMesh(figureMesh({ at: [4, 2, 0], heading: Math.PI / 2 }), { color: "#e8590c" });
app.scene.addMesh(figureMesh({ speed: 1.3, phase: 0.3, height: 1.2 }));   // a child, mid-stride

// A walking person keeps its solids and moves them every frame.
const anna = new Figure({ color: "#1c7ed6" });
app.renderer.addExternalObject(anna.root, "anna");
let x = 0;
app.onAnimate((dt) => {
  const speed = 1.3;                       // m/s
  x += speed * dt;
  anna.root.position.set(x, 0, 0);         // the root is on the ground under the body
  anna.root.rotation.z = 0;                // +X is the way the figure faces
  anna.advance(speed * dt, speed);         // the stride follows the distance walked
  anna.update({ speed });
});
```

## What to know

- **The stride follows the distance.** `figure.advance(distance, speed)` moves the stride on by the distance actually covered, so a foot on the ground stays where it is. Stride length and cadence come from the speed and the leg (`figureStride`): about 1.4 m and 113 steps a minute at 1.3 m/s for a 1.75 m body.
- **Speed 0 stands**, and the pose blends between standing and walking below about 0.45 m/s. A negative speed walks backwards. The gait is a walk: above about 2.3 m/s a person would run, which the figure does not.
- **The head turns** with `lookYaw` / `lookPitch` (radians), for an avatar that looks where its person looks.
- **Z up, metres.** In a Y-up `sketch()` pass `up: "z"`, or turn the mesh with `MeshTransform.swapAxes`.
- **Without a view**: `figurePose` gives the joints for a moment of the stride and `figureParts` the 27 solids of the body, both in `tekto/core` (no three.js), for a renderer of your own or a drawing.
- `figureMesh` builds a closed mesh each call: right for a handful of still people, not for animating. For that use `Figure`.
