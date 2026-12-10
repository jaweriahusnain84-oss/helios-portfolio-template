import { useEffect, useRef } from "react";
import * as THREE from "three";



type Shape = "icosa" | "torus" | "octa" | "sphere";

type Props = {
  shape?: Shape;
  color?: string;
  wireframe?: boolean;
  className?: string;
  /** Mouse-parallax intensity (0-1). 0 = static. */
  parallax?: number;
};

/**
 * Lightweight Three.js scene — renders a single floating geometric shape.
 * Designed to be cheap (no lights pipeline, MeshBasicMaterial wireframe).
 * Replace with a GLB loader (GLTFLoader) if you want a real avatar/model.
 */
export default function ThreeScene({
  shape = "icosa",
  color = "#c8ff00",
  wireframe = true,
  className,
  parallax = 0.3,
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (() => {
      if (cancelled) return;


      const width = mount.clientWidth;
      const height = mount.clientHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 4;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      let geometry: THREE.BufferGeometry;
      switch (shape) {
        case "torus":
          geometry = new THREE.TorusGeometry(1.1, 0.35, 16, 80);
          break;
        case "octa":
          geometry = new THREE.OctahedronGeometry(1.3, 0);
          break;
        case "sphere":
          geometry = new THREE.SphereGeometry(1.3, 32, 32);
          break;
        default:
          geometry = new THREE.IcosahedronGeometry(1.3, 1);
      }
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        wireframe,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      let mx = 0, my = 0, tx = 0, ty = 0;
      const onMove = (e: MouseEvent) => {
        const rect = mount.getBoundingClientRect();
        mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener("mousemove", onMove);

      const onResize = () => {
        const w = mount.clientWidth, h = mount.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      let raf = 0;
      const animate = () => {
        tx += (mx - tx) * 0.06;
        ty += (my - ty) * 0.06;
        if (!prefersReduced) {
          mesh.rotation.x += 0.0035;
          mesh.rotation.y += 0.005;
        }
        mesh.rotation.x += ty * parallax * 0.02;
        mesh.rotation.y += tx * parallax * 0.02;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(animate);
      };
      animate();

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("resize", onResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [shape, color, wireframe, parallax]);

  return <div ref={mountRef} className={className} aria-hidden />;
}
