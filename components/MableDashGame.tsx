'use client';

import type * as THREE from 'three';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { buildPuppy } from '@/lib/buildPuppy';
import { pub } from '@/content/contact';

// Mable's Sausage Dash — ported from reference/mable-sausage-dash.html.
// The primitive dog is replaced with the shared buildPuppy() model.
export default function MableDashGame() {
  const stageRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const joyRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);

  const startRef = useRef<() => void>(() => {});
  const [screen, setScreen] = useState<'start' | 'playing' | 'end'>('start');
  const [best, setBest] = useState(0);
  const [final, setFinal] = useState(0);
  const [verdict, setVerdict] = useState('');

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let raf = 0;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      const { GLTFLoader } = await import(
        'three/examples/jsm/loaders/GLTFLoader.js'
      );
      if (disposed || !stage) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xf0c48a);
      scene.fog = new THREE.Fog(0xf0c48a, 38, 75);
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);

      scene.add(new THREE.HemisphereLight(0xfff1d6, 0x4a6b3a, 0.9));
      const sun = new THREE.DirectionalLight(0xffd9a0, 1.6);
      sun.position.set(-18, 30, 14);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      Object.assign(sun.shadow.camera, {
        left: -34,
        right: 34,
        top: 34,
        bottom: -34,
        near: 1,
        far: 90,
      });
      scene.add(sun);

      const M = (c: number, o: THREE.MeshStandardMaterialParameters = {}) =>
        new THREE.MeshStandardMaterial(
          Object.assign({ color: c, roughness: 0.85 }, o)
        );
      const mesh = (
        g: THREE.BufferGeometry,
        m: THREE.Material,
        x = 0,
        y = 0,
        z = 0,
        cast = true
      ) => {
        const o = new THREE.Mesh(g, m);
        o.position.set(x, y, z);
        o.castShadow = cast;
        o.receiveShadow = true;
        return o;
      };
      const sph = (
        r: number,
        m: THREE.Material,
        x: number,
        y: number,
        z: number,
        sx = 1,
        sy = 1,
        sz = 1
      ) => {
        const o = mesh(new THREE.SphereGeometry(r, 20, 16), m, x, y, z);
        o.scale.set(sx, sy, sz);
        return o;
      };

      // ground + patio
      const ground = mesh(
        new THREE.PlaneGeometry(120, 120),
        M(0x6f9a4a),
        0,
        0,
        0,
        false
      );
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);
      const patio = mesh(
        new THREE.PlaneGeometry(56, 10),
        M(0xb9a789),
        0,
        0.01,
        -21,
        false
      );
      patio.rotation.x = -Math.PI / 2;
      scene.add(patio);

      // pub building
      const pubGroup = new THREE.Group();
      pubGroup.add(mesh(new THREE.BoxGeometry(40, 9, 8), M(0xa4442e), 0, 4.5, 0));
      const roof = mesh(
        new THREE.CylinderGeometry(0.1, 6.2, 40.6, 4, 1),
        M(0x3b2f2f),
        0,
        11.6,
        0
      );
      roof.rotation.z = Math.PI / 2;
      roof.rotation.x = Math.PI / 4;
      roof.scale.set(1, 1, 0.75);
      pubGroup.add(roof);
      pubGroup.add(
        mesh(new THREE.BoxGeometry(1.6, 3.4, 1.6), M(0x8a3a28), -12, 14, 0)
      );
      pubGroup.add(
        mesh(new THREE.BoxGeometry(1.6, 3.4, 1.6), M(0x8a3a28), 13, 14, 0)
      );
      const win = M(0xfff6dc, { emissive: 0xffc46b, emissiveIntensity: 0.55 });
      for (const x of [-15, -9, 9, 15]) {
        pubGroup.add(
          mesh(new THREE.BoxGeometry(3.6, 3, 0.2), M(0xffffff), x, 3.6, 4.05)
        );
        pubGroup.add(
          mesh(new THREE.BoxGeometry(3.1, 2.5, 0.25), win, x, 3.6, 4.08)
        );
      }
      pubGroup.add(
        mesh(new THREE.BoxGeometry(3, 5.2, 0.3), M(0x4a1a20), 0, 2.6, 4.05)
      );
      // sign
      const signCanvas = document.createElement('canvas');
      signCanvas.width = 1024;
      signCanvas.height = 160;
      const sx = signCanvas.getContext('2d')!;
      sx.fillStyle = '#a4442e';
      sx.fillRect(0, 0, 1024, 160);
      sx.fillStyle = '#E8D9A8';
      sx.font = '700 92px Georgia, serif';
      sx.textAlign = 'center';
      sx.textBaseline = 'middle';
      sx.fillText('PLUME  OF  FEATHERS', 512, 84);
      const signTex = new THREE.CanvasTexture(signCanvas);
      signTex.colorSpace = THREE.SRGBColorSpace;
      pubGroup.add(
        mesh(
          new THREE.PlaneGeometry(22, 3.4),
          new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.9 }),
          0,
          7.4,
          4.06,
          false
        )
      );
      for (const x of [-12, -6, 6, 12]) {
        const b = new THREE.Group();
        b.add(mesh(new THREE.SphereGeometry(0.9, 12, 10), M(0xe8842f), 0, 0, 0));
        b.add(
          mesh(new THREE.SphereGeometry(0.6, 10, 8), M(0xc93545), 0.5, 0.3, 0.3)
        );
        b.add(
          mesh(new THREE.SphereGeometry(0.5, 10, 8), M(0xf2d14b), -0.5, 0.35, 0.2)
        );
        b.position.set(x, 6.2, 4.8);
        pubGroup.add(b);
      }
      pubGroup.position.set(0, 0, -30);
      scene.add(pubGroup);

      // obstacles
      type Obstacle = { x: number; z: number; r: number; wall?: boolean };
      const obstacles: Obstacle[] = [];
      const wood = M(0x8a5a33);
      const woodD = M(0x6b4325);
      function bench(x: number, z: number, rot: number) {
        const g = new THREE.Group();
        g.add(mesh(new THREE.BoxGeometry(4.4, 0.25, 1.8), wood, 0, 1.5, 0));
        for (const s of [-1, 1])
          g.add(mesh(new THREE.BoxGeometry(4.4, 0.2, 0.6), wood, 0, 0.85, s * 1.45));
        for (const s of [-1.8, 1.8])
          for (const t of [-1, 1])
            g.add(
              mesh(new THREE.BoxGeometry(0.2, 1.5, 0.2), woodD, s, 0.75, t * 1.2)
            );
        g.add(
          mesh(
            new THREE.CylinderGeometry(0.18, 0.15, 0.5, 12),
            M(0xc98a2b, { roughness: 0.3 }),
            0.6,
            1.88,
            0.2
          )
        );
        g.add(
          mesh(
            new THREE.CylinderGeometry(0.19, 0.19, 0.12, 12),
            M(0xfff5e0),
            0.6,
            2.18,
            0.2
          )
        );
        g.position.set(x, 0, z);
        g.rotation.y = rot;
        scene.add(g);
        obstacles.push({ x, z, r: 2.4 });
      }
      function tree(x: number, z: number, s = 1) {
        const g = new THREE.Group();
        g.add(
          mesh(new THREE.CylinderGeometry(0.4 * s, 0.6 * s, 4 * s, 8), M(0x5a3d26), 0, 2 * s, 0)
        );
        g.add(
          mesh(
            new THREE.IcosahedronGeometry(2.6 * s, 1),
            M(0x3f6d34, { flatShading: true }),
            0,
            5 * s,
            0
          )
        );
        g.add(
          mesh(
            new THREE.IcosahedronGeometry(1.9 * s, 1),
            M(0x4f8040, { flatShading: true }),
            1.2 * s,
            6.2 * s,
            0.6 * s
          )
        );
        g.position.set(x, 0, z);
        scene.add(g);
        obstacles.push({ x, z, r: 1.1 * s });
      }
      (
        [
          [-14, -12, 0.2],
          [0, -14, 0],
          [14, -12, -0.2],
          [-18, 2, 1.4],
          [8, 2, 0.3],
          [-6, 10, -0.4],
          [16, 12, 1.2],
          [-17, 17, 0.1],
        ] as [number, number, number][]
      ).forEach((b) => bench(...b));
      (
        [
          [-24, -8, 1.1],
          [24, -6, 1.2],
          [-4, -2, 0.9],
          [23, 8, 1.2],
          [-23, 12, 1.1],
          [11, -6, 0.9],
        ] as [number, number, number][]
      ).forEach((t) => tree(...t));
      obstacles.push({ x: 0, z: -30, r: 0, wall: true });

      const fm = M(0xe9dfc8);
      for (let i = -27; i <= 27; i += 3)
        for (const [x, z] of [
          [i, 27],
          [-27, i],
          [27, i],
        ] as [number, number][])
          scene.add(mesh(new THREE.BoxGeometry(0.3, 1.6, 0.3), fm, x, 0.8, z));
      for (const [w, d, x, z] of [
        [54, 0.2, 0, 27],
        [0.2, 54, -27, 0],
        [0.2, 54, 27, 0],
      ] as [number, number, number, number][]) {
        scene.add(mesh(new THREE.BoxGeometry(w, 0.2, d), fm, x, 1.3, z));
        scene.add(mesh(new THREE.BoxGeometry(w, 0.2, d), fm, x, 0.6, z));
      }
      const bulbM = M(0xfff0c0, { emissive: 0xffd27a, emissiveIntensity: 1.2 });
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const x = -24 + t * 48;
        scene.add(
          mesh(
            new THREE.SphereGeometry(0.16, 8, 6),
            bulbM,
            x,
            6.5 - Math.sin(t * Math.PI * 4) * 0.8 + 0.8,
            -24,
            false
          )
        );
      }

      // Mable — the shared puppy model.
      const puppy = buildPuppy({ segments: [28, 20], castShadow: true });
      const mable = new THREE.Group();
      mable.add(puppy.pup);
      mable.scale.setScalar(0.92);
      scene.add(mable);
      const { body, head, legs, tail, tongue } = puppy;

      // Optional Higgsfield GLB: replaces the primitive Mable if present.
      const GLB_YAW = 0;
      const glbHolder = new THREE.Group();
      let glb: THREE.Object3D | null = null;
      new GLTFLoader().load(
        '/models/mable.glb',
        (g) => {
          glb = g.scene;
          const box = new THREE.Box3().setFromObject(glb);
          const size = box.getSize(new THREE.Vector3());
          const c = box.getCenter(new THREE.Vector3());
          const k = 3.2 / Math.max(size.x, size.y, size.z);
          glb.scale.setScalar(k);
          glb.position.set(-c.x * k, -box.min.y * k, -c.z * k);
          glb.traverse((o: THREE.Object3D) => {
            const m = o as THREE.Mesh;
            if (m.isMesh) {
              m.castShadow = true;
              m.receiveShadow = true;
            }
          });
          glbHolder.add(glb);
          glbHolder.rotation.y = GLB_YAW;
          scene.add(glbHolder);
          mable.visible = false;
        },
        undefined,
        () => {}
      );

      // collectibles
      const sausageM = M(0x9b3b24, { roughness: 0.45 });
      const goldM = M(0xf2c14e, { roughness: 0.35, metalness: 0.2 });
      function makeSausage() {
        const g = new THREE.Group();
        const c = mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.1, 14), sausageM);
        c.rotation.z = Math.PI / 2;
        g.add(c);
        g.add(sph(0.28, sausageM, 0.55, 0, 0));
        g.add(sph(0.28, sausageM, -0.55, 0, 0));
        return g;
      }
      function makeYorkshire() {
        const g = new THREE.Group();
        g.add(
          mesh(new THREE.CylinderGeometry(0.8, 0.5, 0.55, 18, 1, true), goldM)
        );
        const rim = mesh(
          new THREE.TorusGeometry(0.75, 0.22, 10, 18),
          goldM,
          0,
          0.3,
          0
        );
        rim.rotation.x = Math.PI / 2;
        g.add(rim);
        return g;
      }

      type Item = {
        g: THREE.Group;
        x: number;
        z: number;
        gold: boolean;
        life: number;
        t: number;
      };
      let items: Item[] = [];
      const free = (x: number, z: number) =>
        Math.abs(x) < 25 &&
        z < 25 &&
        z > -24 &&
        obstacles.every(
          (o) => o.wall || Math.hypot(o.x - x, o.z - z) > o.r + 1.4
        );
      function spawn(gold: boolean) {
        for (let n = 0; n < 40; n++) {
          const x = (Math.random() - 0.5) * 48;
          const z = -22 + Math.random() * 46;
          if (!free(x, z) || Math.hypot(x - P.x, z - P.z) < 5) continue;
          const g = gold ? makeYorkshire() : makeSausage();
          g.position.set(x, 0.7, z);
          scene.add(g);
          items.push({ g, x, z, gold, life: gold ? 6 : 9, t: Math.random() * 6 });
          return;
        }
      }

      // chef
      const chef = new THREE.Group();
      chef.add(
        mesh(new THREE.CylinderGeometry(0.7, 0.8, 2.2, 14), M(0xffffff), 0, 1.6, 0)
      );
      chef.add(
        mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.4, 12), M(0x2f2f3a), 0, 0.2, 0)
      );
      chef.add(sph(0.55, M(0xe8b896), 0, 3.1, 0));
      chef.add(
        mesh(new THREE.CylinderGeometry(0.5, 0.42, 0.9, 14), M(0xffffff), 0, 3.85, 0)
      );
      chef.add(sph(0.55, M(0xffffff), 0, 4.35, 0, 1.1, 0.6, 1.1));
      chef.add(mesh(new THREE.BoxGeometry(0.9, 1.6, 0.1), M(0x6e1a26), 0, 1.6, 0.72));
      chef.scale.setScalar(0.8);
      scene.add(chef);

      // input
      const keys: Record<string, boolean> = {};
      const onKeyDown = (e: KeyboardEvent) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key))
          e.preventDefault();
        keys[e.key.toLowerCase()] = true;
      };
      const onKeyUp = (e: KeyboardEvent) => {
        keys[e.key.toLowerCase()] = false;
      };
      addEventListener('keydown', onKeyDown);
      addEventListener('keyup', onKeyUp);

      const joy = joyRef.current!;
      const knob = knobRef.current!;
      const J = { x: 0, y: 0, id: null as number | null };
      if (matchMedia('(pointer: coarse)').matches) joy.style.display = 'block';
      function joyMove(e: PointerEvent) {
        const r = joy.getBoundingClientRect();
        let dx = e.clientX - r.left - 66;
        let dy = e.clientY - r.top - 66;
        const d = Math.hypot(dx, dy);
        const m = 46;
        if (d > m) {
          dx *= m / d;
          dy *= m / d;
        }
        J.x = dx / m;
        J.y = dy / m;
        knob.style.transform = `translate(${dx}px,${dy}px)`;
      }
      const onJoyDown = (e: PointerEvent) => {
        J.id = e.pointerId;
        joy.setPointerCapture(e.pointerId);
        joyMove(e);
      };
      const onJoyMove = (e: PointerEvent) => {
        if (e.pointerId === J.id) joyMove(e);
      };
      const joyEnd = () => {
        J.id = null;
        J.x = J.y = 0;
        knob.style.transform = '';
      };
      joy.addEventListener('pointerdown', onJoyDown);
      joy.addEventListener('pointermove', onJoyMove);
      joy.addEventListener('pointerup', joyEnd);
      joy.addEventListener('pointercancel', joyEnd);

      // audio
      let ac: AudioContext | null = null;
      function blip(f: number, d = 0.09, type: OscillatorType = 'square') {
        if (!ac) return;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = type;
        o.frequency.value = f;
        g.gain.setValueAtTime(0.08, ac.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
        o.connect(g).connect(ac.destination);
        o.start();
        o.stop(ac.currentTime + d);
      }
      function woof() {
        if (!ac) return;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(320, ac.currentTime);
        o.frequency.exponentialRampToValueAtTime(140, ac.currentTime + 0.18);
        g.gain.setValueAtTime(0.12, ac.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.2);
        o.connect(g).connect(ac.destination);
        o.start();
        o.stop(ac.currentTime + 0.2);
      }

      // state
      const P = { x: 0, z: 10, vx: 0, vz: 0, rot: Math.PI, bump: 0 };
      let score = 0;
      let timeLeft = 60;
      let playing = false;
      let spawnT = 0;
      let combo = 0;
      let comboT = 0;
      let chefT = 0;
      let walk = 0;
      let bestScore = 0;
      try {
        bestScore = +(localStorage.getItem('mableBest') || 0) || 0;
      } catch {}
      setBest(bestScore);

      let toastTimer: ReturnType<typeof setTimeout>;
      function toast(t: string) {
        const el = toastRef.current;
        if (!el) return;
        el.textContent = t;
        el.style.opacity = '1';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => (el.style.opacity = '0'), 700);
      }

      function start() {
        try {
          const Ctx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext })
              .webkitAudioContext;
          ac = ac || (Ctx ? new Ctx() : null);
          ac?.resume();
        } catch {
          ac = null;
        }
        items.forEach((i) => scene.remove(i.g));
        items = [];
        Object.assign(P, { x: 0, z: 10, vx: 0, vz: 0, rot: Math.PI, bump: 0 });
        score = 0;
        timeLeft = 60;
        combo = 0;
        spawnT = 0;
        playing = true;
        for (let i = 0; i < 5; i++) spawn(false);
        if (scoreRef.current) scoreRef.current.textContent = '0';
        setScreen('playing');
        woof();
      }
      startRef.current = start;

      function end() {
        playing = false;
        if (score > bestScore) {
          bestScore = score;
          try {
            localStorage.setItem('mableBest', String(bestScore));
          } catch {}
        }
        setFinal(score);
        setBest(bestScore);
        setVerdict(
          score >= 400
            ? 'Legendary. Mable is officially full.'
            : score >= 250
              ? "Good girl! That's a proper haul."
              : score >= 120
                ? 'Not bad. The chef barely noticed.'
                : 'Mable wants a rematch.'
        );
        setScreen('end');
      }

      function resize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w < h ? 68 : 50;
        camera.updateProjectionMatrix();
      }
      addEventListener('resize', resize);
      resize();

      const clock = new THREE.Clock();
      camera.position.set(0, 18, 27);

      function tick() {
        const dt = Math.min(clock.getDelta(), 0.05);
        const now = clock.elapsedTime;
        let ix = 0;
        let iz = 0;
        if (playing) {
          ix =
            (keys.arrowright || keys.d ? 1 : 0) -
            (keys.arrowleft || keys.a ? 1 : 0) +
            J.x;
          iz =
            (keys.arrowdown || keys.s ? 1 : 0) -
            (keys.arrowup || keys.w ? 1 : 0) +
            J.y;
          const l = Math.hypot(ix, iz);
          if (l > 1) {
            ix /= l;
            iz /= l;
          }
        }
        const speed = 12;
        P.vx += (ix * speed - P.vx) * Math.min(1, dt * 8);
        P.vz += (iz * speed - P.vz) * Math.min(1, dt * 8);
        let nx = P.x + P.vx * dt;
        let nz = P.z + P.vz * dt;
        for (const o of obstacles) {
          if (o.wall) continue;
          const dx = nx - o.x;
          const dz = nz - o.z;
          const d = Math.hypot(dx, dz);
          const m = o.r + 0.9;
          if (d < m && d > 0) {
            nx = o.x + (dx / d) * m;
            nz = o.z + (dz / d) * m;
          }
        }
        P.x = Math.max(-25.5, Math.min(25.5, nx));
        P.z = Math.max(-24.5, Math.min(25.5, nz));
        const sp = Math.hypot(P.vx, P.vz);
        if (sp > 0.5) {
          const target = Math.atan2(P.vx, P.vz);
          let d = target - P.rot;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          P.rot += d * Math.min(1, dt * 12);
        }
        mable.position.set(P.x, 0, P.z);
        mable.rotation.y = P.rot;
        walk += dt * sp * 1.1;
        const swing = Math.sin(walk) * Math.min(1, sp / 6) * 0.7;
        legs[0].rotation.x = swing;
        legs[3].rotation.x = swing;
        legs[1].rotation.x = -swing;
        legs[2].rotation.x = -swing;
        body.position.y = Math.abs(Math.sin(walk)) * 0.12 * Math.min(1, sp / 6);
        head.rotation.x = Math.sin(walk * 2) * 0.04;
        head.rotation.z = Math.sin(now * 1.3) * 0.05;
        tail.rotation.y = Math.sin(now * (playing ? 14 : 6)) * 0.6;
        tongue.scale.y = 0.5 + Math.abs(Math.sin(now * 6)) * 0.25;
        if (glb) {
          const run = Math.min(1, sp / 6);
          const hop = Math.abs(Math.sin(walk));
          glbHolder.position.set(P.x, hop * 0.45 * run, P.z);
          glbHolder.rotation.set(0, P.rot + GLB_YAW, Math.sin(walk) * 0.12 * run);
          glbHolder.scale.set(
            1 + (1 - hop) * 0.06 * run,
            1 - (1 - hop) * 0.1 * run + Math.sin(now * 2) * 0.015,
            1
          );
        }

        chefT += dt * (playing ? 0.35 + (60 - timeLeft) * 0.008 : 0.3);
        chef.position.set(Math.sin(chefT) * 20, 0, -20 + Math.sin(chefT * 2.3) * 3);
        chef.rotation.y = Math.cos(chefT) > 0 ? Math.PI / 2 : -Math.PI / 2;
        if (
          playing &&
          P.bump <= 0 &&
          Math.hypot(chef.position.x - P.x, chef.position.z - P.z) < 2.2
        ) {
          const dx = P.x - chef.position.x;
          const dz = P.z - chef.position.z;
          const d = Math.hypot(dx, dz) || 1;
          P.vx = (dx / d) * 30;
          P.vz = (dz / d) * 30 + 10;
          P.bump = 1;
          score = Math.max(0, score - 20);
          combo = 0;
          if (scoreRef.current) scoreRef.current.textContent = String(score);
          toast('Shoo! −20');
          blip(110, 0.25, 'sawtooth');
        }
        P.bump -= dt;

        if (playing) {
          timeLeft -= dt;
          if (timeRef.current)
            timeRef.current.textContent = String(Math.max(0, Math.ceil(timeLeft)));
          spawnT -= dt;
          if (spawnT <= 0) {
            spawnT = 0.9;
            if (items.length < 9) spawn(Math.random() < 0.12);
          }
          comboT -= dt;
          if (comboT <= 0) combo = 0;
          if (timeLeft <= 0) end();
        }
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.t += dt;
          it.life -= playing ? dt : 0;
          it.g.rotation.y += dt * 2.4;
          it.g.position.y = 0.8 + Math.sin(it.t * 3) * 0.18;
          it.g.visible = it.life > 2 || Math.sin(it.t * 20) > 0;
          if (playing && Math.hypot(it.x - P.x, it.z - P.z) < 1.5) {
            combo++;
            comboT = 1.6;
            let pts = it.gold ? 50 : 10;
            if (combo >= 3) pts *= 2;
            score += pts;
            if (scoreRef.current) scoreRef.current.textContent = String(score);
            toast(
              it.gold
                ? `Golden Yorkshire! +${pts}`
                : combo >= 3
                  ? `Combo x2 +${pts}`
                  : `+${pts}`
            );
            if (it.gold) woof();
            else blip(660 + combo * 80);
            scene.remove(it.g);
            items.splice(i, 1);
            continue;
          }
          if (it.life <= 0) {
            scene.remove(it.g);
            items.splice(i, 1);
          }
        }

        const portrait = window.innerWidth < window.innerHeight;
        const cx = P.x * 0.85;
        const cz = P.z + (portrait ? 20 : 15);
        const cy = portrait ? 20 : 13;
        camera.position.lerp(new THREE.Vector3(cx, cy, cz), Math.min(1, dt * 4));
        camera.lookAt(P.x * 0.85, 2, P.z - 4);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      }
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener('keydown', onKeyDown);
        removeEventListener('keyup', onKeyUp);
        removeEventListener('resize', resize);
        joy.removeEventListener('pointerdown', onJoyDown);
        joy.removeEventListener('pointermove', onJoyMove);
        joy.removeEventListener('pointerup', joyEnd);
        joy.removeEventListener('pointercancel', joyEnd);
        puppy.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div ref={stageRef} className="fixed inset-0" />

      <div className="pointer-events-none fixed inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
        <Link
          href="/"
          className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-gold/50 bg-wine-ink/80 px-4 py-2 font-display text-[18px] text-cream no-underline"
        >
          ← Plume of Feathers
        </Link>
        <div className="flex gap-2.5">
          <div className="flex items-center gap-2.5 rounded-full border border-gold/50 bg-wine-ink/80 px-4 py-2 font-semibold text-cream">
            Score{' '}
            <b ref={scoreRef} className="font-display text-[26px] leading-none text-gold">
              0
            </b>
          </div>
          <div className="flex items-center gap-2.5 rounded-full border border-gold/50 bg-wine-ink/80 px-4 py-2 font-semibold text-cream">
            Time{' '}
            <b ref={timeRef} className="font-display text-[26px] leading-none text-gold">
              60
            </b>
          </div>
        </div>
      </div>

      <div
        ref={toastRef}
        className="pointer-events-none fixed left-1/2 top-[84px] -translate-x-1/2 font-display text-[30px] font-extrabold text-gold opacity-0 transition-opacity duration-200 [text-shadow:0_2px_0_#2A0A12]"
      />

      <div
        ref={joyRef}
        aria-hidden="true"
        className="fixed bottom-6 left-6 hidden h-[132px] w-[132px] touch-none rounded-full border-2 border-cream/40 bg-cream/15"
      >
        <div
          ref={knobRef}
          className="absolute left-[41px] top-[41px] h-[50px] w-[50px] rounded-full bg-gold"
        />
      </div>

      {screen === 'start' && (
        <div className="fixed inset-0 grid place-items-center bg-wine-ink/80 p-5">
          <div className="flex w-full max-w-[460px] flex-col gap-4 rounded-[18px] bg-cream p-8 text-center text-ink shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <h1 className="m-0 font-display text-[44px] font-extrabold text-wine">
              Mable&apos;s Sausage Dash
            </h1>
            <p className="m-0 text-ink-soft">
              The kitchen&apos;s dropped the sausages all over the beer garden at
              the Plume. Help Mable grab as many as she can in 60 seconds before
              the chef notices.
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <span className="rounded-lg bg-sand px-2.5 py-1.5">Sausage +10</span>
              <span className="rounded-lg bg-sand px-2.5 py-1.5">
                Golden Yorkshire +50
              </span>
              <span className="rounded-lg bg-sand px-2.5 py-1.5">
                Grab 3 quick for a combo
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <span className="rounded-lg bg-sand px-2.5 py-1.5">
                Arrow keys / WASD
              </span>
              <span className="rounded-lg bg-sand px-2.5 py-1.5">
                Joystick on touch
              </span>
            </div>
            <button
              onClick={() => startRef.current()}
              className="btn mx-auto min-h-[52px] bg-wine px-7 text-[18px] text-cream"
            >
              Play
            </button>
            {best > 0 && (
              <p className="m-0 text-[13px] text-muted">Best score: {best}</p>
            )}
          </div>
        </div>
      )}

      {screen === 'end' && (
        <div className="fixed inset-0 grid place-items-center bg-wine-ink/80 p-5">
          <div className="flex w-full max-w-[460px] flex-col gap-4 rounded-[18px] bg-cream p-8 text-center text-ink shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <h2 className="m-0 font-display text-[34px] text-wine">
              Time&apos;s up!
            </h2>
            <div className="font-display text-[72px] font-extrabold leading-none text-wine">
              {final}
            </div>
            <p className="m-0 text-ink-soft">{verdict}</p>
            {best > 0 && (
              <p className="m-0 text-[13px] text-muted">Best score: {best}</p>
            )}
            <button
              onClick={() => startRef.current()}
              className="btn mx-auto min-h-[52px] bg-wine px-7 text-[18px] text-cream"
            >
              Play again
            </button>
            <p className="m-0 text-[13px] text-muted">
              Come and meet the real Mable at {pub.name}, Upper Green, Ickleford.
              Tables: {pub.phone}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
