// The 3D puppy "Mable" — a chunky chibi Saint Bernard built from smooth
// spheres, ported faithfully from the prototype (reference/puppy-mable-3d.js).
// Shared by the site mascot (components/PuppyMable) and the game
// (components/MableDashGame) so there is exactly one Mable.

import * as THREE from 'three';

export type Puppy = {
  /** Top-level group — add to the scene. Faces +z. Feet rest near y = 0. */
  pup: THREE.Group;
  /** Inner body group (bobs while walking). */
  body: THREE.Group;
  head: THREE.Group;
  /** [eyeL, catchlightL, eyeR, catchlightR] — catchlights are indexes 1 & 3. */
  eyes: THREE.Mesh[];
  /** [left, right]. */
  ears: THREE.Group[];
  /** Diagonal pairs are legs[0]+legs[3] and legs[1]+legs[2]. */
  legs: THREE.Group[];
  tail: THREE.Group;
  tongue: THREE.Mesh;
  /** Dispose all geometries/materials this puppy created. */
  dispose: () => void;
};

export type PuppyOptions = {
  /** Sphere tessellation. 64×48 matches the prototype; lower it for perf. */
  segments?: [number, number];
  /** Enable shadow casting on every mesh (for the game's shadow map). */
  castShadow?: boolean;
};

export function buildPuppy(opts: PuppyOptions = {}): Puppy {
  const [wSeg, hSeg] = opts.segments ?? [64, 48];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const mat = (c: number, o?: THREE.MeshStandardMaterialParameters) => {
    const m = new THREE.MeshStandardMaterial(
      Object.assign({ color: c, roughness: 0.75 }, o || {})
    );
    materials.push(m);
    return m;
  };

  const W = mat(0xfffaf2);
  const B = mat(0xa85a24);
  const D = mat(0x3a2214);
  const K = mat(0x0e0a08, { roughness: 0.2 });
  const P = mat(0xf08a96, { roughness: 0.5 });
  const G = mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.8 });
  const C = mat(0xf59aa8, { transparent: true, opacity: 0.55 });

  // Sphere helper with per-axis scale.
  const S = (
    rad: number,
    m: THREE.Material,
    x: number,
    y: number,
    z: number,
    sx = 1,
    sy = 1,
    sz = 1
  ) => {
    const g = new THREE.SphereGeometry(rad, wSeg, hSeg);
    geometries.push(g);
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    return o;
  };

  const grp = (x: number, y: number, z: number) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    return g;
  };

  const pup = new THREE.Group();

  const body = grp(0, 0, 0);
  pup.add(body);
  body.add(S(1, W, 0, 1.3, 0, 1.05, 0.92, 1.3));
  body.add(S(1, B, 0, 1.55, -0.18, 0.98, 0.66, 1.12));
  body.add(S(0.75, W, 0, 1.25, 0.75, 1, 1, 0.8));

  const head = grp(0, 2.55, 0.95);
  body.add(head);
  head.add(S(1.08, W, 0, 0, 0, 1.06, 0.96, 0.95));
  head.add(S(1.1, B, 0, 0.26, -0.16, 1.07, 0.84, 0.94));
  head.add(S(0.5, W, 0, 0.36, 0.58, 0.3, 0.86, 0.9));

  const eyes: THREE.Mesh[] = [];
  for (const sx of [-1, 1]) {
    head.add(S(0.3, D, sx * 0.4, 0.1, 0.8, 1, 0.92, 0.55));
    const e = S(0.21, K, sx * 0.4, 0.1, 0.9);
    head.add(e);
    eyes.push(e);
    const sh = S(0.065, G, sx * 0.4 - 0.07, 0.19, 1.08);
    head.add(sh);
    eyes.push(sh);
    head.add(S(0.15, C, sx * 0.66, -0.22, 0.74, 1, 0.7, 0.5));
  }
  head.add(S(0.5, W, 0, -0.34, 0.8, 1.12, 0.74, 0.86)); // muzzle
  head.add(S(0.15, K, 0, -0.12, 1.2, 1.35, 0.9, 1)); // nose
  const tongue = S(0.15, P, 0, -0.64, 1.0, 1, 0.42, 1.3);
  head.add(tongue);

  const ears: THREE.Group[] = [];
  for (const sx of [-1, 1]) {
    const e = grp(sx * 1.0, 0.36, 0.02);
    e.add(S(0.52, B, 0, -0.5, 0, 0.36, 1.18, 0.82));
    head.add(e);
    ears.push(e);
  }

  const legs: THREE.Group[] = [];
  for (const [x, z] of [
    [-0.46, 0.62],
    [0.46, 0.62],
    [-0.46, -0.62],
    [0.46, -0.62],
  ]) {
    const l = grp(x, 1.0, z);
    const cg = new THREE.CylinderGeometry(0.21, 0.19, 0.8, 18);
    geometries.push(cg);
    const c = new THREE.Mesh(cg, W);
    c.position.y = -0.4;
    l.add(c);
    l.add(S(0.25, W, 0, -0.82, 0.06, 1, 0.62, 1.3)); // paw
    body.add(l);
    legs.push(l);
  }

  const tail = grp(0, 1.75, -1.22);
  body.add(tail);
  const tcg = new THREE.CylinderGeometry(0.15, 0.09, 0.75, 14);
  geometries.push(tcg);
  const tc = new THREE.Mesh(tcg, B);
  tc.position.set(0, 0.3, -0.12);
  tc.rotation.x = -0.5;
  tail.add(tc);
  tail.add(S(0.14, W, 0, 0.66, -0.3)); // tail tip

  if (opts.castShadow) {
    pup.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { pup, body, head, eyes, ears, legs, tail, tongue, dispose };
}
