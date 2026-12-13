'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { buildPuppy } from '@/lib/buildPuppy';

// Mable walks along the bottom of every page: she tracks scroll, follows the
// pointer when idle, wanders now and then, and hops with a speech bubble on tap.
// Ported from the prototype; the model itself lives in lib/buildPuppy.
export default function PuppyMable() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const [bubble, setBubble] = useState(false);
  const [noGL, setNoGL] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Mutable animation state shared with the render + step loops (no re-renders).
  const anim = useRef({ px: 8, face: 1, walking: false, jump: 0 });
  const ptr = useRef({ x: 0, y: 0 });
  const bubbleRef = useRef(false);
  bubbleRef.current = bubble;

  // Detect reduced-motion up front.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // WebGL puppy + render loop. Skipped entirely under reduced motion.
  useEffect(() => {
    if (reduced) {
      // Park her bottom-right, static, still tappable.
      if (wrapRef.current) wrapRef.current.style.left = 'auto';
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    let raf = 0;
    let renderer: import('three').WebGLRenderer | undefined;
    let disposePuppy: (() => void) | undefined;
    let running = true;

    let cleanupThree = () => {};

    (async () => {
      const THREE = await import('three');
      if (!running) return;

      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
        });
      } catch {
        setNoGL(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(260, 260, false);

      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
      cam.position.set(0, 3.4, 12);
      cam.lookAt(0, 1.7, 0);

      scene.add(new THREE.HemisphereLight(0xfff4e6, 0x8a6a5a, 1.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(4, 7, 7);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffc98a, 2.2);
      rim.position.set(-5, 4, -6);
      scene.add(rim);

      const { pup, body, head, eyes, ears, legs, tail, tongue, dispose } =
        buildPuppy();
      disposePuppy = dispose;
      scene.add(pup);

      const shadowGeo = new THREE.CircleGeometry(1.5, 32);
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x2a0a12,
        transparent: true,
        opacity: 0.2,
      });
      const shadow = new THREE.Mesh(shadowGeo, shadowMat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.02;
      scene.add(shadow);

      const onPtr = (e: PointerEvent) => {
        const rc = canvas.getBoundingClientRect();
        ptr.current = {
          x: (e.clientX - (rc.left + rc.width / 2)) / 400,
          y: (e.clientY - (rc.top + rc.height * 0.35)) / 400,
        };
      };
      window.addEventListener('pointermove', onPtr, { passive: true });

      let yaw = 0;
      let phase = 0;
      let last = performance.now();
      let blinkAt = 2;
      let walkAmt = 0;

      const loop = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        const t = now / 1000;
        last = now;
        const st = anim.current;

        walkAmt += ((st.walking ? 1 : 0) - walkAmt) * Math.min(1, dt * 8);
        phase += dt * 13 * walkAmt;
        const tYaw = walkAmt > 0.3 ? st.face * 0.95 : 0;
        yaw += (tYaw - yaw) * Math.min(1, dt * 7);
        pup.rotation.y = yaw;

        const sw = Math.sin(phase) * 0.65 * walkAmt;
        legs[0].rotation.x = sw;
        legs[3].rotation.x = sw;
        legs[1].rotation.x = -sw;
        legs[2].rotation.x = -sw;

        const bob = Math.abs(Math.sin(phase)) * 0.14 * walkAmt;
        body.position.y = bob + Math.sin(t * 2.2) * 0.025 * (1 - walkAmt);

        const lx = Math.max(-1, Math.min(1, ptr.current.x));
        const ly = Math.max(-1, Math.min(1, ptr.current.y));
        head.rotation.y +=
          ((lx * 0.7 - yaw * 0.4) * (1 - walkAmt) - head.rotation.y) *
          Math.min(1, dt * 6);
        head.rotation.x +=
          (ly * 0.35 * (1 - walkAmt) +
            Math.sin(phase * 2) * 0.05 -
            head.rotation.x) *
          Math.min(1, dt * 6);
        head.rotation.z = Math.sin(t * 1.4) * 0.09 * (1 - walkAmt);

        ears[0].rotation.z =
          -0.22 - Math.sin(phase + 0.9) * 0.35 * walkAmt - Math.sin(t * 2) * 0.04;
        ears[1].rotation.z =
          0.22 + Math.sin(phase + 0.9) * 0.35 * walkAmt + Math.sin(t * 2) * 0.04;
        ears.forEach((e) => {
          e.rotation.x =
            -Math.abs(Math.sin(phase)) * 0.3 * walkAmt - st.jump * 0.8;
        });

        tail.rotation.z = Math.sin(t * (st.walking ? 18 : 10)) * 0.7;
        tongue.scale.y = 0.42 + Math.abs(Math.sin(t * 7)) * 0.18;

        blinkAt -= dt;
        const bl = blinkAt < 0 ? 0.1 : 1;
        if (blinkAt < -0.13) blinkAt = 2.5 + Math.random() * 3;
        eyes.forEach((e, i) => {
          e.scale.y = i === 1 || i === 3 ? bl : 0.92 * bl + (bl < 1 ? 0 : 0.08);
        });

        if (st.jump > 0) st.jump = Math.max(0, st.jump - dt * 1.8);
        const jp = Math.sin((1 - st.jump) * Math.PI) * (st.jump > 0 ? 1 : 0);
        pup.position.y = jp * 1.1;
        pup.scale.set(
          1 + (st.jump > 0.85 ? 0.12 : 0),
          1 - (st.jump > 0.85 ? 0.12 : 0) + jp * 0.06,
          1
        );
        shadow.scale.setScalar(1 - jp * 0.35 + walkAmt * 0.1);

        renderer!.render(scene, cam);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      // Pause rendering while the tab is hidden.
      const onVis = () => {
        if (document.hidden) {
          cancelAnimationFrame(raf);
        } else {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      };
      document.addEventListener('visibilitychange', onVis);

      cleanupThree = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onPtr);
        document.removeEventListener('visibilitychange', onVis);
        shadowGeo.dispose();
        shadowMat.dispose();
      };
    })();

    return () => {
      running = false;
      cleanupThree();
      disposePuppy?.();
      renderer?.dispose();
    };
  }, [reduced]);

  // Position stepping: scroll tracking + occasional wandering. Shared by the
  // WebGL and SVG puppies (both read anim.current). Off under reduced motion.
  useEffect(() => {
    if (reduced) return;

    let target = 8;
    let lastScroll = 0;

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      target = 4 + (h > 0 ? window.scrollY / h : 0) * 78;
      lastScroll = Date.now();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const timer = window.setInterval(() => {
      const st = anim.current;
      if (
        Date.now() - lastScroll > 6000 &&
        !bubbleRef.current &&
        Math.random() < 0.012
      ) {
        target = 4 + Math.random() * 78;
      }
      const dx = target - st.px;
      if (Math.abs(dx) > 0.4 && !bubbleRef.current) {
        const stepv = Math.sign(dx) * Math.min(Math.abs(dx), 0.45);
        st.px += stepv;
        st.face = Math.sign(dx);
        st.walking = true;
      } else if (st.walking) {
        st.walking = false;
      }
      // Drive the DOM directly — no React re-render.
      if (wrapRef.current) wrapRef.current.style.left = `${st.px}%`;
      if (svgRef.current) {
        svgRef.current.classList.toggle('walking', st.walking);
        svgRef.current.style.transform =
          st.face < 0 ? 'scaleX(-1)' : 'none';
      }
    }, 40);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(timer);
    };
  }, [reduced]);

  const showSvg = noGL || reduced;

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed z-[60] flex w-[170px] flex-col items-center gap-1.5 sm:w-[260px]"
      style={{
        bottom: 'calc(-30px + env(safe-area-inset-bottom, 0px))',
        left: reduced ? 'auto' : '8%',
        right: reduced ? '12px' : 'auto',
      }}
    >
      {bubble && (
        <div className="pointer-events-auto flex w-[190px] flex-col gap-2 rounded-2xl border-2 border-wine bg-paper p-3.5 text-ink shadow-[0_10px_30px_rgba(42,8,16,0.25)]">
          <span className="font-display text-[17px] font-semibold text-wine">
            Woof! I&apos;m Mable.
          </span>
          <Link
            href="/#mable"
            onClick={() => setBubble(false)}
            className="rounded-full bg-wine px-3.5 py-2.5 text-center text-sm font-semibold text-cream no-underline"
          >
            Ask me a question
          </Link>
          <Link
            href="/#book"
            onClick={() => setBubble(false)}
            className="rounded-full bg-gold px-3.5 py-2.5 text-center text-sm font-semibold text-wine-deep no-underline"
          >
            Book a table
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          anim.current.jump = 1;
          anim.current.walking = false;
          setBubble((b) => !b);
        }}
        aria-label="Mable the pub dog: tap to ask her something or book a table"
        className="pup pointer-events-auto block cursor-pointer border-0 bg-transparent p-0"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-[170px] w-[170px] sm:h-[260px] sm:w-[260px]"
          style={{ display: showSvg ? 'none' : 'block' }}
        />
        {showSvg && <FallbackPuppy svgRef={svgRef} />}
      </button>
    </div>
  );
}

// Flat SVG fallback for no-WebGL and reduced-motion. CSS animations on `.pup`
// are disabled under reduced motion by globals.css.
function FallbackPuppy({
  svgRef,
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
}) {
  return (
    <svg
      ref={svgRef}
      width="180"
      height="153"
      viewBox="0 0 200 170"
      aria-hidden="true"
    >
      <ellipse cx="100" cy="160" rx="70" ry="7" fill="#2A0A12" opacity="0.18" />
      <g className="tail">
        <path
          d="M44 96 C26 86 20 70 26 58 C32 66 38 80 50 88 Z"
          fill="#9A4F1F"
        />
        <circle cx="26" cy="59" r="6" fill="#FFFFFF" />
      </g>
      <rect className="leg legB" x="58" y="112" width="20" height="42" rx="10" fill="#EFE7DA" />
      <rect className="leg legC" x="116" y="112" width="20" height="42" rx="10" fill="#EFE7DA" />
      <g className="bod">
        <ellipse cx="95" cy="106" rx="56" ry="34" fill="#FFFFFF" />
        <path
          d="M44 100 C46 76 70 66 96 68 C116 69 128 78 130 90 C112 98 70 102 44 100 Z"
          fill="#9A4F1F"
        />
      </g>
      <rect className="leg legA" x="44" y="114" width="21" height="42" rx="10.5" fill="#FFFFFF" />
      <rect className="leg legD" x="130" y="114" width="21" height="42" rx="10.5" fill="#FFFFFF" />
      <g className="head">
        <ellipse cx="123" cy="82" rx="15" ry="27" fill="#7E3E17" transform="rotate(18 123 82)" />
        <circle cx="150" cy="66" r="44" fill="#FFFFFF" />
        <path
          d="M108 62 C110 34 132 22 150 22 C168 22 190 34 192 62 C184 54 170 50 158 52 L150 74 L142 52 C130 50 116 54 108 62 Z"
          fill="#9A4F1F"
        />
        <ellipse cx="135" cy="66" rx="12" ry="11" fill="#3A2214" />
        <ellipse cx="165" cy="66" rx="12" ry="11" fill="#3A2214" />
        <circle cx="135" cy="67" r="8" fill="#120A06" />
        <circle cx="165" cy="67" r="8" fill="#120A06" />
        <circle cx="138" cy="64" r="3" fill="#FFFFFF" />
        <circle cx="168" cy="64" r="3" fill="#FFFFFF" />
        <circle cx="126" cy="84" r="6" fill="#F2A7B0" opacity="0.7" />
        <circle cx="174" cy="84" r="6" fill="#F2A7B0" opacity="0.7" />
        <ellipse cx="150" cy="90" rx="22" ry="15" fill="#FFFFFF" stroke="#E4DCCF" strokeWidth="1.5" />
        <ellipse cx="150" cy="82" rx="8" ry="6" fill="#1C1C1C" />
        <path d="M142 96 Q150 102 158 96" stroke="#1C1C1C" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M145 99 Q150 116 155 99 Z" fill="#E2737F" />
        <ellipse cx="183" cy="82" rx="15" ry="27" fill="#9A4F1F" transform="rotate(-18 183 82)" />
      </g>
    </svg>
  );
}
