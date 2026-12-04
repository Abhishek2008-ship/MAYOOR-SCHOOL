import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type ParticleFieldProps = {
  className?: string;
  /** Dust motes per layer. Kept modest so ordinary laptops stay at frame rate. */
  count?: number;
};

/**
 * A shallow drift of gold dust in front of the hero photograph.
 *
 * One `Points` object, no post-processing, no per-frame allocations. Rendering
 * pauses when the layer scrolls out of view or the tab is hidden.
 */
export function ParticleField({ className, count }: ParticleFieldProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      return; // No WebGL — the hero is complete without it.
    }

    const compact = window.innerWidth < 760;
    const total = count ?? (compact ? 220 : 620);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
    camera.position.z = 10;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearAlpha(0);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;';
    mount.appendChild(renderer.domElement);

    // Soft round sprite so points read as light, not squares.
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const ctx = sprite.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 245, 224, 1)');
      gradient.addColorStop(0.32, 'rgba(220, 195, 153, 0.62)');
      gradient.addColorStop(1, 'rgba(197, 164, 109, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const map = new THREE.CanvasTexture(sprite);

    const positions = new Float32Array(total * 3);
    const sizes = new Float32Array(total);
    const speeds = new Float32Array(total);
    const phases = new Float32Array(total);

    for (let i = 0; i < total; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      sizes[i] = 0.05 + Math.random() * 0.16;
      speeds[i] = 0.12 + Math.random() * 0.34;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 0.12,
      map,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      color: new THREE.Color('#e8d3ab'),
    });

    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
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
    let clock = 0;
    const positionAttribute = geometry.getAttribute('position') as THREE.BufferAttribute;

    const render = () => {
      frame = requestAnimationFrame(render);
      if (!inView || document.hidden) return;

      clock += 0.006;
      eased.x += (pointer.x - eased.x) * 0.03;
      eased.y += (pointer.y - eased.y) * 0.03;

      for (let i = 0; i < total; i += 1) {
        const yIndex = i * 3 + 1;
        positions[yIndex] += speeds[i] * 0.0042;
        if (positions[yIndex] > 7) positions[yIndex] = -7;
        positions[i * 3] += Math.sin(clock + phases[i]) * 0.0009;
      }
      positionAttribute.needsUpdate = true;

      points.rotation.z = Math.sin(clock * 0.4) * 0.03;
      camera.position.x += (eased.x * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (-eased.y * 0.38 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(mount);

    window.addEventListener('pointermove', onPointer, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
      map.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [count]);

  return <div className={className} ref={mountRef} aria-hidden="true" />;
}
