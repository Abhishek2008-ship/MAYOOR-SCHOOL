import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * A slowly turning wireframe orb — three concentric icosahedra that stand in for
 * a crest or an armillary sphere. Used as a single decorative focus, never as a
 * scene the page depends on.
 */
export function Orbital({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setClearAlpha(0);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;';
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color('#c5a46d'),
      transparent: true,
      opacity: 0.5,
    });

    const shells = [
      { radius: 1.85, detail: 1, opacity: 0.42 },
      { radius: 1.32, detail: 0, opacity: 0.62 },
      { radius: 0.78, detail: 0, opacity: 0.5 },
    ];

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.LineBasicMaterial[] = [];

    shells.forEach((shell) => {
      const shellMaterial = material.clone();
      shellMaterial.opacity = shell.opacity;
      const geometry = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(shell.radius, shell.detail));
      const lines = new THREE.LineSegments(geometry, shellMaterial);
      group.add(lines);
      geometries.push(geometry);
      materials.push(shellMaterial);
    });

    const ringGeometry = new THREE.TorusGeometry(2.25, 0.004, 8, 128);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#c5a46d'),
      transparent: true,
      opacity: 0.34,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2.6;
    group.add(ring);

    scene.add(group);

    const pointer = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    let frame = 0;
    let inView = true;

    const render = () => {
      frame = requestAnimationFrame(render);
      if (!inView || document.hidden) return;

      group.rotation.y += 0.0024;
      group.rotation.x += (pointer.y * 0.28 - group.rotation.x) * 0.02;
      group.rotation.z = Math.sin(group.rotation.y * 0.5) * 0.08;
      ring.rotation.z += 0.0016;

      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(mount);

    window.addEventListener('pointermove', onPointer, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((m) => m.dispose());
      ringGeometry.dispose();
      ringMaterial.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className={className} ref={mountRef} aria-hidden="true" />;
}
