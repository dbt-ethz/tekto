/**
 * The shaders of three.js' GTAO pass (three/examples/jsm/shaders/GTAOShader.js and
 * PoissonDenoiseShader.js, r183), copied unchanged. three.js took the pass out of its examples
 * in r188, and an app brings its own three.js: tekto's ambient occlusion must not depend on
 * which release that is. `GtaoPass.ts` runs them.
 *
 * Copyright © 2010-2026 three.js authors, MIT License:
 * https://github.com/mrdoob/three.js/blob/r183/LICENSE
 */

export const FULLSCREEN_VERTEX = /* glsl */`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;

/** Ground-truth ambient occlusion from the depth and the normals of a frame. */
export const GTAO_FRAGMENT = /* glsl */`
varying vec2 vUv;
uniform highp sampler2D tNormal;
uniform highp sampler2D tDepth;
uniform sampler2D tNoise;
uniform vec2 resolution;
uniform float cameraNear;
uniform float cameraFar;
uniform mat4 cameraProjectionMatrix;
uniform mat4 cameraProjectionMatrixInverse;
uniform mat4 cameraWorldMatrix;
uniform float radius;
uniform float distanceExponent;
uniform float thickness;
uniform float distanceFallOff;
uniform float scale;
#if SCENE_CLIP_BOX == 1
  uniform vec3 sceneBoxMin;
  uniform vec3 sceneBoxMax;
#endif

#include <common>
#include <packing>

#ifndef FRAGMENT_OUTPUT
#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
#endif

vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
  #else
    vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
  #endif
  vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
  return viewSpacePosition.xyz / viewSpacePosition.w;
}

float getDepth(const vec2 uv) {
  return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
}

float fetchDepth(const ivec2 uv) {
  return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
}

float getViewZ(const in float depth) {
  #if PERSPECTIVE_CAMERA == 1
    return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
  #else
    return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
  #endif
}

vec3 computeNormalFromDepth(const vec2 uv) {
  vec2 size = vec2(textureSize(tDepth, 0));
  ivec2 p = ivec2(uv * size);
  float c0 = fetchDepth(p);
  float l2 = fetchDepth(p - ivec2(2, 0));
  float l1 = fetchDepth(p - ivec2(1, 0));
  float r1 = fetchDepth(p + ivec2(1, 0));
  float r2 = fetchDepth(p + ivec2(2, 0));
  float b2 = fetchDepth(p - ivec2(0, 2));
  float b1 = fetchDepth(p - ivec2(0, 1));
  float t1 = fetchDepth(p + ivec2(0, 1));
  float t2 = fetchDepth(p + ivec2(0, 2));
  float dl = abs((2.0 * l1 - l2) - c0);
  float dr = abs((2.0 * r1 - r2) - c0);
  float db = abs((2.0 * b1 - b2) - c0);
  float dt = abs((2.0 * t1 - t2) - c0);
  vec3 ce = getViewPosition(uv, c0).xyz;
  vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
  vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
  return normalize(cross(dpdx, dpdy));
}

vec3 getViewNormal(const vec2 uv) {
  #if NORMAL_VECTOR_TYPE == 2
    return normalize(textureLod(tNormal, uv, 0.).rgb);
  #elif NORMAL_VECTOR_TYPE == 1
    return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
  #else
    return computeNormalFromDepth(uv);
  #endif
}

vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
  vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
  vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
  float sampleSceneDepth = getDepth(sampleUv);
  return vec3(sampleUv, sampleSceneDepth);
}

void main() {
  float depth = getDepth(vUv.xy);

  #ifdef USE_REVERSED_DEPTH_BUFFER
    if (depth <= 0.0) {
      discard;
      return;
    }
  #else
    if (depth >= 1.0) {
      discard;
      return;
    }
  #endif

  vec3 viewPos = getViewPosition(vUv, depth);
  vec3 viewNormal = getViewNormal(vUv);

  float radiusToUse = radius;
  float distanceFalloffToUse = thickness;
  #if SCREEN_SPACE_RADIUS == 1
    float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
    radiusToUse *= radiusScale;
    distanceFalloffToUse *= radiusScale;
  #endif

  #if SCENE_CLIP_BOX == 1
    vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
    float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
    if (boxDistance > radiusToUse) {
      discard;
      return;
    }
  #endif

  vec2 noiseResolution = vec2(textureSize(tNoise, 0));
  vec2 noiseUv = vUv * resolution / noiseResolution;
  vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
  vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
  vec3 tangent = normalize(vec3(randomVec.xy, 0.));
  vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
  mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

  const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
  const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
  float ao = 0.0;
  for (int i = 0; i < DIRECTIONS; ++i) {

    float angle = float(i) / float(DIRECTIONS) * PI;
    vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
    sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

    vec3 viewDir = normalize(-viewPos.xyz);
    vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
    vec3 sliceTangent = cross(sliceBitangent, viewDir);
    vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

    vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
    vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

    for (int j = 0; j < STEPS; ++j) {
      vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

      vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
      vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
      vec3 viewDelta = sampleSceneViewPos - viewPos;
      if (abs(viewDelta.z) < thickness) {
        float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
        cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
      }

      sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
      sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
      viewDelta = sampleSceneViewPos - viewPos;
      if (abs(viewDelta.z) < thickness) {
        float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
        cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
      }
    }

    vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
    float nx = dot(normalInSlice, sliceTangent);
    float ny = dot(normalInSlice, viewDir);
    float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
    float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
    float occlusion = nx * nxb + ny * nyb;
    ao += occlusion;
  }

  ao = clamp(ao / float(DIRECTIONS), 0., 1.);
#if SCENE_CLIP_BOX == 1
  ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
#endif
  ao = pow(ao, scale);

  gl_FragColor = FRAGMENT_OUTPUT;
}`;

/** Smooths the noise of the occlusion, keeping the edges of depth and normals. */
export const DENOISE_FRAGMENT = /* glsl */`
varying vec2 vUv;

uniform sampler2D tDiffuse;
uniform sampler2D tNormal;
uniform sampler2D tDepth;
uniform sampler2D tNoise;
uniform vec2 resolution;
uniform mat4 cameraProjectionMatrixInverse;
uniform float lumaPhi;
uniform float depthPhi;
uniform float normalPhi;
uniform float radius;
uniform int index;

#include <common>
#include <packing>

#ifndef SAMPLE_LUMINANCE
#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
#endif

#ifndef FRAGMENT_OUTPUT
#define FRAGMENT_OUTPUT vec4(denoised, 1.)
#endif

float getLuminance(const in vec3 a) {
  return SAMPLE_LUMINANCE;
}

const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
  #else
    vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
  #endif
  vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
  return viewSpacePosition.xyz / viewSpacePosition.w;
}

float getDepth(const vec2 uv) {
#if DEPTH_VALUE_SOURCE == 1
  return textureLod(tDepth, uv.xy, 0.0).a;
#else
  return textureLod(tDepth, uv.xy, 0.0).r;
#endif
}

float fetchDepth(const ivec2 uv) {
  #if DEPTH_VALUE_SOURCE == 1
    return texelFetch(tDepth, uv.xy, 0).a;
  #else
    return texelFetch(tDepth, uv.xy, 0).r;
  #endif
}

vec3 computeNormalFromDepth(const vec2 uv) {
  vec2 size = vec2(textureSize(tDepth, 0));
  ivec2 p = ivec2(uv * size);
  float c0 = fetchDepth(p);
  float l2 = fetchDepth(p - ivec2(2, 0));
  float l1 = fetchDepth(p - ivec2(1, 0));
  float r1 = fetchDepth(p + ivec2(1, 0));
  float r2 = fetchDepth(p + ivec2(2, 0));
  float b2 = fetchDepth(p - ivec2(0, 2));
  float b1 = fetchDepth(p - ivec2(0, 1));
  float t1 = fetchDepth(p + ivec2(0, 1));
  float t2 = fetchDepth(p + ivec2(0, 2));
  float dl = abs((2.0 * l1 - l2) - c0);
  float dr = abs((2.0 * r1 - r2) - c0);
  float db = abs((2.0 * b1 - b2) - c0);
  float dt = abs((2.0 * t1 - t2) - c0);
  vec3 ce = getViewPosition(uv, c0).xyz;
  vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
              : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
  vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
              : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
  return normalize(cross(dpdx, dpdy));
}

vec3 getViewNormal(const vec2 uv) {
#if NORMAL_VECTOR_TYPE == 2
  return normalize(textureLod(tNormal, uv, 0.).rgb);
#elif NORMAL_VECTOR_TYPE == 1
  return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
#else
  return computeNormalFromDepth(uv);
#endif
}

void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
  vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
  float sampleDepth = getDepth(sampleUv);
  vec3 sampleNormal = getViewNormal(sampleUv);
  vec3 neighborColor = sampleTexel.rgb;
  vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

  float normalDiff = dot(viewNormal, sampleNormal);
  float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
  float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
  float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
  float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
  float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
  float w = lumaSimilarity * depthSimilarity * normalSimilarity;

  denoised += w * neighborColor;
  totalWeight += w;
}

void main() {
  float depth = getDepth(vUv.xy);
  vec3 viewNormal = getViewNormal(vUv);
  if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
    discard;
    return;
  }
  vec4 texel = textureLod(tDiffuse, vUv, 0.0);
  vec3 center = texel.rgb;
  vec3 viewPos = getViewPosition(vUv, depth);

  vec2 noiseResolution = vec2(textureSize(tNoise, 0));
  vec2 noiseUv = vUv * resolution / noiseResolution;
  vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
          vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
        mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

  float totalWeight = 1.0;
  vec3 denoised = texel.rgb;
  for (int i = 0; i < SAMPLES; i++) {
    vec3 sampleDir = poissonDisk[i];
    vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
    vec2 sampleUv = vUv + offset;
    denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
  }

  if (totalWeight > 0.) {
    denoised /= totalWeight;
  }
  gl_FragColor = FRAGMENT_OUTPUT;
}`;

/** The occlusion as a multiplier over the frame. */
export const BLEND_FRAGMENT = /* glsl */`
uniform float intensity;
uniform sampler2D tDiffuse;
varying vec2 vUv;

void main() {
  vec4 texel = texture2D( tDiffuse, vUv );
  gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
}`;
