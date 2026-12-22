# Figures

<Live page="figures" label="Figures" />

People give a model its scale, and in a shared view they show where the others are. tekto has one abstract figure in one colour, shaped as a lay figure (the wooden artist's mannequin, a *Gliederpuppe*): round-ended limbs with a narrower ball at every joint, pointed paddle hands, wedge feet, a ribcage, a round waist and a pelvis, an egg of a head. It stands and walks, as a woman or a man. It comes in two forms: a **mesh** for a still person in a scene, a drawing or an export, and a **`Figure`** for people who move in a 3D view.

```ts
import { appShell, Figure, figureMesh } from "tekto";

const app = appShell({ container: document.getElementById("app")!, title: "People", params: {} });

// A still person is a mesh like any other: Z up, metres, feet on the ground at `at`.
app.scene.addMesh(figureMesh({ at: [4, 2, 0], heading: Math.PI / 2 }), { color: "#e8590c" });
app.scene.addMesh(figureMesh({ speed: 1.3, phase: 0.3, height: 1.2 }));   // a child, mid-stride
app.scene.addMesh(figureMesh({ sex: "female", at: [5, 2, 0] }));           // a woman, 1.65 m

// A walking person keeps its solids and moves them every frame.
const anna = new Figure({ sex: "female", color: "#1c7ed6" });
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
- **Women and men.** `sex: "female"` gives a woman's body: 1.65 m unless a `height` is given (a man is 1.75 m), and, as a female lay figure, the same parts in another build: narrower shoulders, a pinched waist, a pelvis nearly as wide as her shoulders, slimmer arms and smaller hands and feet, so she reads as a woman from any side and at a distance. She walks with her feet nearer one line and a little more roll of the hips. The default is `"male"`.
- **A finish.** `new Figure({ finish: "plastic" })` makes a figure glossy and clear-coated, like a model maker's figure in a strong colour, catching the sky and the room; the default `"matte"` glows a little in its colour so it keeps it in shade.
- **Z up, metres.** In a Y-up `sketch()` pass `up: "z"`, or turn the mesh with `MeshTransform.swapAxes`.
- **Without a view**: `figurePose` gives the joints for a moment of the stride and `figureParts` the solids of the body (balls, and capsules whose outline `capsuleOutline` gives), all in `tekto/core` (no three.js), for a renderer of your own or a drawing.
- `figureMesh` builds a closed mesh each call: right for a handful of still people, not for animating. For that use `Figure`.

## Figure models

The skeleton and its walk are code and stay the same; what is built on them is a **figure model**: plain data, a list of solids placed on the joints. Every figure takes `model` (`figureMesh({ model })`, `new Figure({ model })`, `figure.setModel(model)`). tekto ships the versions the figure has had, in `figureModels`:

- `layFigure` (the default): the wooden artist's mannequin; a woman differs by build alone.
- `layFigureHair`: the lay figure as it was first rounded, a woman with a bust and hair.
- `jointed`: the first lay figure, flat-ended limbs between big ball joints, mitten hands.
- `abstract`: the first figure, rounded blocks and balls.

A model saves and reads back as JSON, one part to a line, so it can be sent, edited by hand or by an agent, and opened again: `writeFigureModel(model)` gives the text, `readFigureModel(text)` checks it part by part and says what is wrong with a part it cannot read. The playground's Figures page has File ▸ Save figure model and Open figure model.

```json
{
  "name": "Stick",
  "male": {
    "parts": [
      {"name":"leg","solid":"capsule","side":true,"from":{"joint":"hip"},"to":{"joint":"ankle"},"radius":0.02},
      {"name":"arm","solid":"capsule","side":true,"from":{"joint":"shoulder"},"to":{"joint":"wrist"},"radius":0.015},
      {"name":"body","solid":"capsule","from":{"joint":"pelvis"},"to":{"joint":"neck"},"radius":0.03},
      {"name":"head","solid":"sphere","at":{"joint":"head"},"radius":0.1}
    ]
  }
}
```

- **A part** is a ball `at` a point, or a solid `from` one point `to` another. A point is a joint (`pelvis`, `chest`, `neck`, `head`, and one each side: `hip`, `knee`, `ankle`, `shoulder`, `elbow`, `wrist`), moved by an `offset` of [forward, left, up] in the joint's frame; `toward` and `by` take a point part of the way to another joint.
- **Its size** is a `radius` (a ball's, or a limb's at each end, `[from, to]`), or half-sizes along the frame's directions (`size: { forward, left, up }`). A capsule's `ends` are how far its domes reach as shares of its length: `[0, 0]` is flat-ended, `"round"` (the default with a radius) is half a ball at each end.
- **`side: true`** makes one each side, `nameL` and `nameR`; an offset to the left goes to the right on the right side.
- **Sizes are metres for a body 1.75 m tall** and scale with the figure's height. A model may set where the shoulder and hip joints are (`shoulderHalf`, `hipHalf`, shares of the height) and give a woman a body of her own (`female`); without one she is built as the man, at her height.
