import { ShaderChunk } from 'three';

/*
 * Haze that thins with height (spec revision 50). The air's haze lies mostly in the lowest kilometres: until now the
 * scene's FogExp2 hazed every line of sight alike, so the ground looked as washed out from 8 km up as from a valley
 * floor. Now the haze along a line of sight is weighted by the mean density of the air it passes through, falling
 * off by e every HAZE_SCALE_M of height: valleys and low views stay hazy, views from high up and across high ground
 * are clear, and near the ground nothing changes (the calibration of HAZE_DENSITY holds there).
 *
 * three.js's shared fog chunks are replaced, so every material with fog (terrain, trees, towns, roads, jets, clouds)
 * hazes alike. The environment marks fog that should not thin (inside a cloud) with a negative density.
 */

/** Height over which the haze thins by a factor of e, metres. */
export const HAZE_SCALE_M = 2000;

/**
 * The mean density of the air along a line of sight from height `from` to height `to` (metres), as a share of the
 * density at sea level.
 */
export function hazeThinning(from: number, to: number): number {
  const a = Math.max(0, from);
  const b = Math.max(0, to);
  const dh = b - a;
  if (Math.abs(dh) < 1) return Math.exp(-a / HAZE_SCALE_M);
  return ((Math.exp(-a / HAZE_SCALE_M) - Math.exp(-b / HAZE_SCALE_M)) * HAZE_SCALE_M) / dh;
}

/** The FogExp2 density that hazes a line of sight at the camera's height as the thinning haze does. */
export function densityAtHeight(density: number, cameraY: number): number {
  return density < 0 ? -density : density * Math.sqrt(hazeThinning(cameraY, cameraY));
}

const PARS_VERTEX = /* glsl */ `
#ifdef USE_FOG
  varying float vFogDepth;
  varying float vFogRise;
#endif
`;

const VERTEX = /* glsl */ `
#ifdef USE_FOG
  // Distance along the line of sight, and how far the point lies above the camera (world up in view space).
  vFogDepth = length(mvPosition.xyz);
  vFogRise = dot(mvPosition.xyz, viewMatrix[1].xyz);
#endif
`;

const PARS_FRAGMENT = /* glsl */ `
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying float vFogRise;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif
`;

const FRAGMENT = /* glsl */ `
#ifdef USE_FOG
  #ifdef FOG_EXP2
    // Mean air density along the line of sight, relative to sea level (revision 50); 1 for fog marked negative.
    float hazeFrom = max(cameraPosition.y, 0.0);
    float hazeTo = max(cameraPosition.y + vFogRise, 0.0);
    float hazeRise = hazeTo - hazeFrom;
    float hazeThin = abs(hazeRise) < 1.0
      ? exp(-hazeFrom / ${HAZE_SCALE_M.toFixed(1)})
      : (exp(-hazeFrom / ${HAZE_SCALE_M.toFixed(1)}) - exp(-hazeTo / ${HAZE_SCALE_M.toFixed(1)})) * ${HAZE_SCALE_M.toFixed(1)} / hazeRise;
    if (fogDensity < 0.0) hazeThin = 1.0;
    float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth * hazeThin);
  #else
    float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif
`;

let installed = false;

/** Replaces three.js's fog chunks with the thinning haze; call before any material compiles. Safe to call again. */
export function installHeightHaze(): void {
  if (installed) return;
  installed = true;
  ShaderChunk.fog_pars_vertex = PARS_VERTEX;
  ShaderChunk.fog_vertex = VERTEX;
  ShaderChunk.fog_pars_fragment = PARS_FRAGMENT;
  ShaderChunk.fog_fragment = FRAGMENT;
}
