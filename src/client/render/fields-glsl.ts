/*
 * Farmland as field systems (spec revision 50), worked out per pixel from the world position so it never repeats and
 * matches the map: the land is cut into blocks about FIELD_BLOCK_M across (warped, so their edges wander), each farmed
 * its own way, turned its own way: most in the narrow strips typical of Polish farmland, the rest in larger fields.
 * Every strip or field grows one crop of FIELD_CROPS, a shade apart from its neighbours, with drill rows close up and
 * grassy balks between strips; block edges are farm tracks or hedgerows. Further out, as strips shrink below a pixel,
 * the detail gives way to the block's own mean colour, so far farmland is a mottle of blocks rather than shimmer.
 *
 * Shared by the terrain shader and the grass (which leaves out its tufts where a field is ploughed soil).
 */

/** A crop: linear colour, how common it is, and whether it is bare soil. */
export interface Crop {
  color: readonly [number, number, number];
  weight: number;
  soil: boolean;
}

/**
 * The crops, after the colours of the Sentinel-2 photo of Polish farmland the game used before (k-means over its
 * fields: muted greens, olives, browns and a few golden stubble fields), a little brighter as seen from low down.
 */
export const FIELD_CROPS: readonly Crop[] = [
  { color: [0.045, 0.095, 0.045], weight: 0.17, soil: false }, // maize, beet, potatoes: dark green
  { color: [0.07, 0.112, 0.05], weight: 0.14, soil: false }, // clover, young grass
  { color: [0.03, 0.068, 0.04], weight: 0.07, soil: false }, // young cereal, dark
  { color: [0.1, 0.104, 0.062], weight: 0.13, soil: false }, // drying crops, olive
  { color: [0.135, 0.142, 0.07], weight: 0.08, soil: false }, // rapeseed gone to seed
  { color: [0.24, 0.19, 0.1], weight: 0.11, soil: false }, // ripe wheat and barley, golden
  { color: [0.3, 0.245, 0.145], weight: 0.05, soil: false }, // stubble, pale
  { color: [0.115, 0.083, 0.052], weight: 0.15, soil: true }, // ploughed, brown
  { color: [0.18, 0.132, 0.082], weight: 0.1, soil: true }, // harrowed, dry and light
];

/** Mean field colour, weighted: what a block of fields averages to from afar. */
export function cropMean(crops: readonly Crop[] = FIELD_CROPS): [number, number, number] {
  const total = crops.reduce((s, c) => s + c.weight, 0);
  const m: [number, number, number] = [0, 0, 0];
  for (const c of crops) for (let k = 0; k < 3; k++) m[k] += (c.color[k] * c.weight) / total;
  return m;
}

/** A field block's size, metres. */
export const FIELD_BLOCK_M = 1400;

const v3 = (c: readonly number[]) => `vec3(${c.map((v) => v.toFixed(4)).join(', ')})`;
const total = FIELD_CROPS.reduce((s, c) => s + c.weight, 0);
let run = 0;
const thresholds = FIELD_CROPS.map((c) => (run += c.weight / total));

/**
 * GLSL: `vec4 fieldColor(vec2 p, float px)` gives a field's linear colour (rgb) and how much it is bare soil (a) at
 * world position p (x, z in metres), for a pixel `px` metres across (detail fades as px grows). Also `fNoise`.
 */
export const FIELDS_GLSL = /* glsl */ `
float fHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float fNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(fHash(i), fHash(i + vec2(1.0, 0.0)), u.x), mix(fHash(i + vec2(0.0, 1.0)), fHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
const vec3 F_CROP[${FIELD_CROPS.length}] = vec3[${FIELD_CROPS.length}](${FIELD_CROPS.map((c) => v3(c.color)).join(', ')});
const float F_UPTO[${FIELD_CROPS.length}] = float[${FIELD_CROPS.length}](${thresholds.map((t) => t.toFixed(4)).join(', ')});
const float F_SOIL[${FIELD_CROPS.length}] = float[${FIELD_CROPS.length}](${FIELD_CROPS.map((c) => (c.soil ? '1.0' : '0.0')).join(', ')});
const vec3 F_MEAN = ${v3(cropMean())};

vec4 fieldColor(vec2 p, float px) {
  const float B = ${FIELD_BLOCK_M.toFixed(1)};
  // The block: the nearest of jittered points about B apart, over warped coordinates so block edges wander.
  vec2 q = p / B + 0.22 * (vec2(fNoise(p / 820.0), fNoise(p / 820.0 + 19.7)) - 0.5);
  vec2 cell = floor(q);
  float d1 = 9.0;
  float d2 = 9.0;
  vec2 id = cell;
  vec2 other = cell;
  vec2 centre = cell;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = cell + vec2(float(i), float(j));
      vec2 o = g + 0.15 + 0.7 * vec2(fHash(g), fHash(g + 17.31));
      float d = distance(q, o);
      if (d < d1) {
        d2 = d1;
        other = id;
        d1 = d;
        id = g;
        centre = o;
      } else if (d < d2) {
        d2 = d;
        other = g;
      }
    }
  }
  vec4 h = vec4(fHash(id + 1.7), fHash(id + 5.3), fHash(id + 9.1), fHash(id + 13.9));
  // Each block turned its own way, about a regional grain (taken at the block's centre, so its strips run straight).
  float ang = fNoise(centre * B / 16000.0) * 6.2832 + (h.x - 0.5) * 1.3;
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 local = p - centre * B;
  vec2 uv = vec2(dot(local, dir), dot(local, vec2(-dir.y, dir.x)));
  // Most blocks in narrow strips, the rest in larger fields.
  bool strips = h.y < 0.62;
  float w = strips ? mix(14.0, 42.0, h.z) : mix(80.0, 240.0, h.z);
  float len = strips ? mix(140.0, 460.0, h.w) : mix(180.0, 520.0, h.w);
  float si = floor(uv.x / w);
  float off = fHash(vec2(si, h.x * 97.0)) * len;
  float along = (uv.y + off) / len;
  float sj = floor(along);
  float pick = fHash(vec2(si, sj) + id * 7.13);
  // Further out, strips go in fours: each group a crop of its own, a little nearer the mean, so the land keeps a
  // mottle of fields where single strips would shimmer.
  float gpick = fHash(vec2(floor(si / 4.0), sj) + id * 5.31);
  vec3 crop = F_CROP[${FIELD_CROPS.length - 1}];
  float soil = F_SOIL[${FIELD_CROPS.length - 1}];
  vec3 group = crop;
  float gsoil = soil;
  for (int k = ${FIELD_CROPS.length - 1}; k >= 0; k--) {
    if (pick < F_UPTO[k]) {
      crop = F_CROP[k];
      soil = F_SOIL[k];
    }
    if (gpick < F_UPTO[k]) {
      group = F_CROP[k];
      gsoil = F_SOIL[k];
    }
  }
  crop *= 0.86 + 0.28 * fHash(vec2(sj, si) + id * 3.7);
  group = mix(group * (0.86 + 0.28 * fHash(vec2(sj, floor(si / 4.0)) + id * 2.9)), F_MEAN, 0.3);
  // Within a field: soil and growth patches, and tractor tramlines every 20 m close up.
  float patchy = fNoise(p / 46.0 + id * 3.1) * 0.6 + fNoise(p / 13.0) * 0.4;
  crop *= 0.9 + 0.2 * patchy;
  float tram = 1.0 - smoothstep(0.25, 0.7, abs(fract(uv.x / 20.0 + 0.5) - 0.5) * 20.0);
  crop *= 1.0 - 0.12 * tram * (1.0 - smoothstep(0.3, 1.0, px)) * (strips ? 0.0 : 1.0);
  // Drill rows along the strips, 3 m apart, close up.
  crop *= 1.0 + 0.07 * (1.0 - smoothstep(0.4, 1.4, px)) * sin(uv.x * 2.0944);
  // Grassy balks between strips and fields.
  float ex = min(fract(uv.x / w), 1.0 - fract(uv.x / w)) * w;
  float ey = min(fract(along), 1.0 - fract(along)) * len;
  float balk = (1.0 - smoothstep(0.7, 2.0, min(ex, ey))) * (1.0 - smoothstep(1.0, 3.5, px));
  crop = mix(crop, vec3(0.06, 0.095, 0.045), balk * 0.85);
  soil *= 1.0 - balk;
  // As strips shrink below pixels the groups of four take over, and further still the block's own mean colour.
  vec3 mean = F_MEAN * (0.84 + 0.32 * fHash(id + 29.3)) * vec3(1.0 + 0.12 * (h.z - 0.5), 1.0, 1.0 - 0.12 * (h.z - 0.5));
  float detail = 1.0 - smoothstep(0.3 * w, 1.1 * w, px);
  float grouped = 1.0 - smoothstep(1.3 * w, 4.4 * w, px);
  vec3 col = mix(mean, mix(group, crop, detail), grouped);
  soil = mix(gsoil * grouped, soil, detail);
  // Block edges: hedgerows (dark) or farm tracks (pale), as the pair of blocks decides.
  float edgeM = (d2 - d1) * B * 0.5;
  bool hedge = fHash(id + other) > 0.55;
  float bw = hedge ? 5.0 : 2.2;
  float border = (1.0 - smoothstep(bw * 0.5, bw, edgeM)) * (1.0 - smoothstep(bw, bw * 3.0, px));
  col = mix(col, hedge ? vec3(0.028, 0.05, 0.024) : vec3(0.16, 0.13, 0.092), border);
  soil *= 1.0 - border;
  return vec4(col, soil);
}
`;
