"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ORANGE = new THREE.Color("#ff4d00");
const LIME = new THREE.Color("#c8ff2e");

/** Faceted liquid blob that leans toward the cursor and floods lime when the pointer is over the hero. Plain three.js, loaded lazily. */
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
    camera.position.z = 6.2;

    const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.18 } };
    const material = new THREE.MeshPhysicalMaterial({
      color: ORANGE.clone(),
      roughness: 0.22,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      flatShading: true,
    });
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader =
        "uniform float uTime;\nuniform float uAmp;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `vec3 transformed = position;
           float d = sin(position.x * 2.1 + uTime) * sin(position.y * 2.5 + uTime * 1.3) * sin(position.z * 1.9 + uTime * 0.7);
           transformed += normal * d * uAmp;`
        );
    };
    const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, small ? 10 : 18), material);
    scene.add(blob);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.035, 12, 160),
      new THREE.MeshStandardMaterial({ color: "#0e0e0c", roughness: 0.4 })
    );
    ring.rotation.x = 1.15;
    scene.add(ring);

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
      camera.position.z = camera.aspect < 0.9 ? 7.4 : 6.2;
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
      uniforms.uTime.value = t * 0.9;
      uniforms.uAmp.value = 0.16 + hover * 0.16;
      material.color.copy(ORANGE).lerp(LIME, hover);
      blob.rotation.y += 0.004 + hover * 0.006;
      blob.rotation.x += (target.y * 0.6 - blob.rotation.x) * 0.05;
      blob.position.x += (target.x * 0.35 - blob.position.x) * 0.05;
      ring.rotation.z = t * 0.25;
      ring.rotation.y += (target.x * 0.5 - ring.rotation.y) * 0.05;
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
