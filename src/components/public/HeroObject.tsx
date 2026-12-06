"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ORANGE = new THREE.Color("#ff4d00");
const LIME = new THREE.Color("#c8ff2e");

/** 3D NorthFlow "N" that leans toward the cursor and floods lime when the pointer is over the hero. Plain three.js, loaded lazily. */
export default function HeroObject() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.z = 7.4;

    const material = new THREE.MeshPhysicalMaterial({
      color: ORANGE.clone(),
      roughness: 0.25,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });

    // The NorthFlow "N" as one outline, extruded and bevelled.
    const outline = [
      [-1.1, -1.2], [-1.1, 1.2], [-0.45, 1.2], [0.5, -0.25], [0.5, 1.2],
      [1.1, 1.2], [1.1, -1.2], [0.45, -1.2], [-0.5, 0.25], [-0.5, -1.2],
    ];
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    const nGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.6,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.08,
      bevelSegments: small ? 3 : 6,
    });
    nGeo.center();
    const logo = new THREE.Group();
    logo.add(new THREE.Mesh(nGeo, material));

    // The lime dot from the logo, top-right.
    const dotMat = new THREE.MeshPhysicalMaterial({ color: LIME.clone(), roughness: 0.2, clearcoat: 1 });
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), dotMat);
    dot.position.set(1.45, 1.5, 0);
    logo.add(dot);
    scene.add(logo);

    scene.add(new THREE.AmbientLight("#ffffff", 0.6));
    const key = new THREE.DirectionalLight("#fff3e0", 2.2);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#c8ff2e", 1.6);
    rim.position.set(-4, -2, -3);
    scene.add(rim);

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.position.z = camera.aspect < 0.9 ? 8.2 : 7.4;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // Pointer: tilt target, hover (inside the hero section) floods colour.
    const target = { x: 0, y: 0, hover: 0 };
    const section = el.closest("section") ?? el;
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / innerWidth) * 2 - 1;
      target.y = (e.clientY / innerHeight) * 2 - 1;
    };
    const onEnter = () => (target.hover = 1);
    const onLeave = () => (target.hover = 0);
    addEventListener("pointermove", onMove);
    section.addEventListener("pointerenter", onEnter);
    section.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    let hover = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      hover += (target.hover - hover) * 0.06;
      material.color.copy(ORANGE).lerp(LIME, hover);
      dotMat.color.copy(LIME).lerp(ORANGE, hover);
      // Lean toward the cursor, with a slow idle sway and float.
      logo.rotation.y += (target.x * 0.7 + Math.sin(t * 0.6) * 0.25 - logo.rotation.y) * 0.06;
      logo.rotation.x += (target.y * 0.45 - logo.rotation.x) * 0.06;
      logo.position.y = Math.sin(t * 1.1) * 0.08;
      dot.position.y = 1.5 + Math.sin(t * 2.2) * 0.1;
      renderer.render(scene, camera);
    };
    if (reduce) renderer.render(scene, camera);
    else tick();
    el.parentElement?.setAttribute("data-ready", "");

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerenter", onEnter);
      section.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" aria-hidden="true" />;
}
