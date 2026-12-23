/**
 * Ground-truth ambient occlusion of a scene as a texture: three.js' `GTAOPass`
 * (three/examples/jsm/postprocessing, r183) reduced to what `AmbientOcclusion` uses, and typed.
 * It lives here because three.js took the pass out of its examples in r188; an app brings its own
 * three.js, and tekto must load on whichever release that is.
 *
 * Copyright © 2010-2026 three.js authors, MIT License:
 * https://github.com/mrdoob/three.js/blob/r183/LICENSE
 */
import * as THREE from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { createRandom } from "../../kernel/math/random";
import { BLEND_FRAGMENT, DENOISE_FRAGMENT, FULLSCREEN_VERTEX, GTAO_FRAGMENT } from "./gtaoShaders";

const AO_SAMPLES = 16;
const DENOISE_SAMPLES = 16;
const DENOISE_RINGS = 2;

export class GtaoPass {
  /** Draws the normals; its clipping planes are the section's. */
  readonly normalMaterial = new THREE.MeshNormalMaterial({ blending: THREE.NoBlending });
  /** Multiplies `tDiffuse` (the occlusion) over the frame, by `intensity`. */
  readonly blendMaterial: THREE.ShaderMaterial;
  private aoMaterial: THREE.ShaderMaterial;
  private denoiseMaterial: THREE.ShaderMaterial;
  private normals: THREE.WebGLRenderTarget;
  private ao: THREE.WebGLRenderTarget;
  private denoised: THREE.WebGLRenderTarget;
  private magicSquare = magicSquareNoise(5);
  private noise = denoiseNoise(64);
  private quad = new FullScreenQuad();
  private hidden: THREE.Object3D[] = [];
  private clearColor = new THREE.Color();

  constructor(private scene: THREE.Scene, width: number, height: number) {
    const depth = new THREE.DepthTexture(width, height);
    depth.format = THREE.DepthStencilFormat;
    depth.type = THREE.UnsignedInt248Type;
    this.normals = new THREE.WebGLRenderTarget(width, height, {
      minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: THREE.HalfFloatType, depthTexture: depth,
    });
    this.ao = new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, depthBuffer: false });
    this.denoised = this.ao.clone();

    this.aoMaterial = new THREE.ShaderMaterial({
      defines: {
        PERSPECTIVE_CAMERA: 1, SAMPLES: AO_SAMPLES, NORMAL_VECTOR_TYPE: 1, DEPTH_SWIZZLING: "x",
        SCREEN_SPACE_RADIUS: 0, SCREEN_SPACE_RADIUS_SCALE: "100.0", SCENE_CLIP_BOX: 0,
      },
      uniforms: {
        tNormal: { value: this.normals.texture },
        tDepth: { value: depth },
        tNoise: { value: this.magicSquare },
        resolution: { value: new THREE.Vector2(width, height) },
        cameraNear: { value: 0 },
        cameraFar: { value: 0 },
        cameraProjectionMatrix: { value: new THREE.Matrix4() },
        cameraProjectionMatrixInverse: { value: new THREE.Matrix4() },
        cameraWorldMatrix: { value: new THREE.Matrix4() },
        radius: { value: 0.25 },
        distanceExponent: { value: 1.5 },
        thickness: { value: 1 },
        distanceFallOff: { value: 1 },
        scale: { value: 1 },
      },
      vertexShader: FULLSCREEN_VERTEX, fragmentShader: GTAO_FRAGMENT,
      blending: THREE.NoBlending, depthTest: false, depthWrite: false,
    });

    this.denoiseMaterial = new THREE.ShaderMaterial({
      defines: {
        SAMPLES: DENOISE_SAMPLES, SAMPLE_VECTORS: poissonDisk(DENOISE_SAMPLES, DENOISE_RINGS),
        NORMAL_VECTOR_TYPE: 1, DEPTH_VALUE_SOURCE: 0,
      },
      uniforms: {
        tDiffuse: { value: this.ao.texture },
        tNormal: { value: this.normals.texture },
        tDepth: { value: depth },
        tNoise: { value: this.noise },
        resolution: { value: new THREE.Vector2(width, height) },
        cameraProjectionMatrixInverse: { value: new THREE.Matrix4() },
        lumaPhi: { value: 10 },
        depthPhi: { value: 2 },
        normalPhi: { value: 3 },
        radius: { value: 6 },
        index: { value: 0 },
      },
      vertexShader: FULLSCREEN_VERTEX, fragmentShader: DENOISE_FRAGMENT,
      depthTest: false, depthWrite: false,
    });

    this.blendMaterial = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: this.denoised.texture }, intensity: { value: 1 } },
      vertexShader: FULLSCREEN_VERTEX, fragmentShader: BLEND_FRAGMENT,
      transparent: true, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendEquationAlpha: THREE.AddEquation,
      blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.DstAlphaFactor, blendDstAlpha: THREE.ZeroFactor,
    });
  }

  /** How far the occlusion reaches, in the scene's units. */
  setRadius(radius: number): void { this.aoMaterial.uniforms.radius.value = radius; }

  /** In device pixels. */
  setSize(width: number, height: number): void {
    for (const t of [this.normals, this.ao, this.denoised]) t.setSize(width, height);
    this.aoMaterial.uniforms.resolution.value.set(width, height);
    this.denoiseMaterial.uniforms.resolution.value.set(width, height);
  }

  /** Computes the occlusion seen by a perspective camera, into `blendMaterial`'s texture. */
  render(gl: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera): void {
    // Lines and points cast no occlusion.
    this.scene.traverse((o) => {
      const kind = o as THREE.Object3D & { isPoints?: boolean; isLine?: boolean; isLine2?: boolean };
      if ((kind.isPoints || kind.isLine || kind.isLine2) && o.visible) { o.visible = false; this.hidden.push(o); }
    });
    const override = this.scene.overrideMaterial;
    this.scene.overrideMaterial = this.normalMaterial;
    this.into(gl, this.normals, 0x7777ff, () => gl.render(this.scene, camera));
    this.scene.overrideMaterial = override;
    for (const o of this.hidden) o.visible = true;
    this.hidden.length = 0;

    const u = this.aoMaterial.uniforms;
    u.cameraNear.value = camera.near;
    u.cameraFar.value = camera.far;
    u.cameraProjectionMatrix.value.copy(camera.projectionMatrix);
    u.cameraProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse);
    u.cameraWorldMatrix.value.copy(camera.matrixWorld);
    this.fill(gl, this.aoMaterial, this.ao);

    this.denoiseMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse);
    this.fill(gl, this.denoiseMaterial, this.denoised);
  }

  dispose(): void {
    for (const d of [this.normals, this.ao, this.denoised, this.magicSquare, this.noise, this.normalMaterial,
      this.aoMaterial, this.denoiseMaterial, this.blendMaterial, this.quad]) d.dispose();
  }

  private fill(gl: THREE.WebGLRenderer, material: THREE.Material, target: THREE.WebGLRenderTarget): void {
    this.quad.material = material;
    this.into(gl, target, 0xffffff, () => this.quad.render(gl));
  }

  /** Clears a target and draws into it; the renderer's clear state is as before afterwards. */
  private into(gl: THREE.WebGLRenderer, target: THREE.WebGLRenderTarget, clear: number, draw: () => void): void {
    gl.getClearColor(this.clearColor);
    const alpha = gl.getClearAlpha(), autoClear = gl.autoClear;
    gl.setRenderTarget(target);
    gl.autoClear = false;
    gl.setClearColor(clear, 1);
    gl.clear();
    draw();
    gl.autoClear = autoClear;
    gl.setClearColor(this.clearColor, alpha);
  }
}

/** The denoiser's sample directions, as a GLSL array literal. */
function poissonDisk(samples: number, rings: number): string {
  const v: string[] = [];
  for (let i = 0; i < samples; i++) {
    const angle = 2 * Math.PI * rings * i / samples;
    const f = (x: number) => x.toFixed(9);
    v.push(`vec3(${f(Math.cos(angle))}, ${f(Math.sin(angle))}, ${f((i / (samples - 1)) ** 2)})`);
  }
  return `vec3[SAMPLES](${v.join(",")})`;
}

/** Directions for the occlusion samples, spread evenly over every size × size block of pixels. */
function magicSquareNoise(size: number): THREE.DataTexture {
  const square = magicSquare(size);
  const data = new Uint8Array(square.length * 4);
  square.forEach((n, i) => {
    const angle = 2 * Math.PI * n / square.length;
    data.set([(Math.cos(angle) * 0.5 + 0.5) * 255, (Math.sin(angle) * 0.5 + 0.5) * 255, 127, 255], i * 4);
  });
  return repeating(data, size);
}

/** A magic square of odd size (the Siamese method). */
function magicSquare(size: number): number[] {
  const square = new Array<number>(size * size).fill(0);
  let i = Math.floor(size / 2), j = size - 1;
  for (let n = 1; n <= size * size;) {
    if (i === -1 && j === size) { j = size - 2; i = 0; }
    else { if (j === size) j = 0; if (i < 0) i = size - 1; }
    if (square[i * size + j] !== 0) { j -= 2; i++; continue; }
    square[i * size + j] = n++;
    j++; i--;
  }
  return square;
}

/** Turns the denoiser's samples at each pixel; seeded, so the same view gives the same picture. */
function denoiseNoise(size: number): THREE.DataTexture {
  const { random } = createRandom(1);
  return repeating(Uint8Array.from({ length: size * size * 4 }, () => random() * 255), size);
}

function repeating(data: Uint8Array<ArrayBuffer>, size: number): THREE.DataTexture {
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}
