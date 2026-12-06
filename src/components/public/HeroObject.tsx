"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

const INK = new THREE.Color("#0e0e0c");
const ORANGE = new THREE.Color("#ff4d00");
const LIME = new THREE.Color("#b8f000");

const vertex = /* glsl */ `
  attribute vec3 color;
  attribute float size;
  uniform float uScale;
  varying vec3 vColor;
  void main() {
    vColor = color;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const fragment = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.35, d));
  }
`;

/**
 * The NorthFlow "N" built from thousands of dots. They fly in and assemble on load,
 * scatter away from the cursor like a magnet and spring back. Plain three.js, loaded lazily.
 */
export default function HeroObject() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.z = 7.6;

    // Sample dots across the surface of an extruded N, plus the logo's dot and loose "dust".
    const outline = [
      [-1.1, -1.2], [-1.1, 1.2], [-0.45, 1.2], [0.5, -0.25], [0.5, 1.2],
      [1.1, 1.2], [1.1, -1.2], [0.45, -1.2], [-0.5, 0.25], [-0.5, -1.2],
    ];
    const nGeo = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))), {
      depth: 0.55,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2,
    });
    nGeo.center();
    const ballGeo = new THREE.SphereGeometry(0.26, 24, 24);
    ballGeo.translate(1.45, 1.5, 0);

    const nCount = small ? 5000 : 9500;
    const ballCount = small ? 260 : 520;
    const dustCount = small ? 140 : 320;
    const count = nCount + ballCount + dustCount;

    const home = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phase = new Float32Array(count);

    const p = new THREE.Vector3();
    const c = new THREE.Color();
    const fill = (geo: THREE.BufferGeometry, from: number, to: number, paint: (i: number) => THREE.Color, size: () => number) => {
      const sampler = new MeshSurfaceSampler(new THREE.Mesh(geo)).build();
      for (let i = from; i < to; i++) {
        sampler.sample(p);
        p.toArray(home, i * 3);
        paint(i).toArray(colors, i * 3);
        sizes[i] = size();
      }
    };
    // Pure ink and orange dots, dithered into a bottom-left → top-right gradient, with lime sparks.
    fill(nGeo, 0, nCount, (i) => {
      const t = THREE.MathUtils.clamp((home[i * 3] + home[i * 3 + 1]) / 4.6 + 0.5, 0, 1);
      return Math.random() < 0.05 ? c.copy(LIME) : c.copy(Math.random() < t * 0.9 ? ORANGE : INK);
    }, () => 0.04 + Math.random() * 0.035);
    fill(ballGeo, nCount, nCount + ballCount, () => c.copy(LIME).lerp(ORANGE, Math.random() * 0.15), () => 0.05);
    for (let i = nCount + ballCount; i < count; i++) {
      p.randomDirection().multiplyScalar(2 + Math.random() * 0.9).toArray(home, i * 3);
      (Math.random() < 0.5 ? ORANGE : INK).toArray(colors, i * 3);
      sizes[i] = 0.025 + Math.random() * 0.03;
    }
    for (let i = 0; i < count; i++) {
      phase[i] = Math.random() * Math.PI * 2;
      // Start scattered far out, so the N assembles itself on load.
      const r = reduce ? 0 : 4 + Math.random() * 5;
      p.randomDirection().multiplyScalar(r);
      pos[i * 3] = home[i * 3] + p.x;
      pos[i * 3 + 1] = home[i * 3 + 1] + p.y;
      pos[i * 3 + 2] = home[i * 3 + 2] + p.z;
    }
    nGeo.dispose();
    ballGeo.dispose();

    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", posAttr);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: { uScale: { value: 1 } },
      transparent: true,
      depthWrite: false,
    });
    const group = new THREE.Group();
    group.add(new THREE.Points(geometry, material));
    scene.add(group);

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      // Dot size in pixels scales with canvas height.
      material.uniforms.uScale.value = height * renderer.getPixelRatio() * 0.9;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // Pointer → point on the N's plane, in the N's own space.
    const ndc = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane();
    const normal = new THREE.Vector3();
    const mouse = new THREE.Vector3(99, 99, 0);
    const tilt = { x: 0, y: 0 };
    let pointerIn = false;
    const section = el.closest("section") ?? el;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      tilt.x = (e.clientX / innerWidth) * 2 - 1;
      tilt.y = (e.clientY / innerHeight) * 2 - 1;
      pointerIn = true;
    };
    const onLeave = () => (pointerIn = false);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const R = 0.75; // cursor influence radius, in N units
    const step = (t: number) => {
      mouse.set(99, 99, 0);
      if (pointerIn) {
        ray.setFromCamera(ndc, camera);
        plane.setFromNormalAndCoplanarPoint(normal.set(0, 0, 1).applyQuaternion(group.quaternion), group.position);
        if (ray.ray.intersectPlane(plane, mouse)) group.worldToLocal(mouse);
        else mouse.set(99, 99, 0);
      }

      const cs = Math.cos(t * 0.15), sn = Math.sin(t * 0.15);
      for (let i = 0; i < count; i++) {
        const k = i * 3;
        let hx = home[k], hz = home[k + 2];
        if (i >= nCount + ballCount) {
          // Dust slowly orbits.
          hx = home[k] * cs - home[k + 2] * sn;
          hz = home[k] * sn + home[k + 2] * cs;
        }
        const w = Math.sin(t * 1.4 + phase[i]) * 0.015;
        const tx = hx + w, ty = home[k + 1] + w, tz = hz;

        const dx = pos[k] - mouse.x, dy = pos[k + 1] - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) + 1e-4;
          const f = (1 - d / R) ** 2 * 0.09;
          vel[k] += (dx / d) * f;
          vel[k + 1] += (dy / d) * f;
          vel[k + 2] += (phase[i] > Math.PI ? 1 : -1) * f * 0.8;
        }
        // Spring home with damping: a jelly-like return.
        vel[k] = (vel[k] + (tx - pos[k]) * 0.035) * 0.88;
        vel[k + 1] = (vel[k + 1] + (ty - pos[k + 1]) * 0.035) * 0.88;
        vel[k + 2] = (vel[k + 2] + (tz - pos[k + 2]) * 0.035) * 0.88;
        pos[k] += vel[k];
        pos[k + 1] += vel[k + 1];
        pos[k + 2] += vel[k + 2];
      }
      posAttr.needsUpdate = true;

      group.rotation.y += (tilt.x * 0.45 + Math.sin(t * 0.5) * 0.18 - group.rotation.y) * 0.05;
      group.rotation.x += (tilt.y * 0.3 - group.rotation.x) * 0.05;
      group.position.y = Math.sin(t * 0.9) * 0.06;
    };

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      step(clock.getElapsedTime());
      renderer.render(scene, camera);
    };
    if (reduce) renderer.render(scene, camera);
    else tick();
    el.parentElement?.setAttribute("data-ready", "");

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" aria-hidden="true" />;
}
