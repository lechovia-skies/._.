import { CanvasTexture, CircleGeometry, DoubleSide, Mesh, MeshStandardMaterial, type Object3D, SRGBColorSpace, type Texture } from 'three';

/**
 * Turning propellers (revision 54): the An-12's blades are cut out of its model (tools/prepare-models.ts) and drawn
 * instead as a disc of four blurred blades that turns. SceneSync and the title screen turn every object named
 * "propeller" about its axis (the aircraft's z).
 */
export const PROPELLER_NAME = 'propeller';
/** Slow enough that four blurred blades read as a fast propeller instead of strobing (the real ones turn 18 times a second). */
export const PROPELLER_RAD_PER_S = 15;

let texture: Texture | null = null;

/** Four blades smeared by their motion over a faint disc, with the darker roots at the hub; null without a DOM (tests). */
function propellerTexture(): Texture | null {
  if (texture) return texture;
  if (typeof document === 'undefined') return null;
  const size = 256;
  const c = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  if (g) {
    g.fillStyle = 'rgba(40, 42, 44, 0.10)';
    g.beginPath();
    g.arc(c, c, c - 2, 0, Math.PI * 2);
    g.fill();
    for (let blade = 0; blade < 4; blade++) {
      const at = (blade * Math.PI) / 2;
      // The blur trails each blade: densest at its leading edge, fading over 40°.
      for (let k = 0; k < 10; k++) {
        const from = at - (k + 1) * 0.07;
        g.fillStyle = `rgba(28, 30, 32, ${0.34 * (1 - k / 10)})`;
        g.beginPath();
        g.moveTo(c, c);
        g.arc(c, c, c - 4, from, from + 0.07);
        g.closePath();
        g.fill();
      }
    }
    g.fillStyle = 'rgba(20, 21, 22, 0.85)';
    g.beginPath();
    g.arc(c, c, size * 0.07, 0, Math.PI * 2);
    g.fill();
  }
  texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

let material: MeshStandardMaterial | null = null;

/** A propeller disc of this radius facing along z, named so it turns. */
export function propellerDisc(radiusM: number): Object3D {
  if (!material) {
    const map = propellerTexture();
    material = new MeshStandardMaterial({ map, color: 0xffffff, opacity: map ? 1 : 0.2, transparent: true, depthWrite: false, side: DoubleSide, roughness: 0.6, metalness: 0.2 });
  }
  const disc = new Mesh(new CircleGeometry(radiusM, 32), material);
  disc.name = PROPELLER_NAME;
  disc.renderOrder = 1;
  return disc;
}

/** Every propeller under `root`, to turn each frame. */
export function findPropellers(root: Object3D): Object3D[] {
  const found: Object3D[] = [];
  root.traverse((o) => {
    if (o.name === PROPELLER_NAME) found.push(o);
  });
  return found;
}

/** Turns the propellers to where they are at this time. */
export function turnPropellers(propellers: readonly Object3D[], timeS: number): void {
  const angle = (timeS * PROPELLER_RAD_PER_S) % (Math.PI * 2);
  for (const p of propellers) p.rotation.z = angle;
}
