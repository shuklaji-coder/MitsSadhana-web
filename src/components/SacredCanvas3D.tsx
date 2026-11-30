'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** Creates a soft radial glow texture on an offscreen canvas for floating 3D diya embers. */
function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 248, 220, 1)');
  gradient.addColorStop(0.28, 'rgba(255, 209, 102, 0.9)');
  gradient.addColorStop(0.6, 'rgba(255, 107, 0, 0.4)');
  gradient.addColorStop(1, 'rgba(255, 107, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Real-time interactive Three.js 3D Sacred Saffron Mandala, lotus petals & floating diya sparks. */
export function SacredCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    // Warm Temple Lighting Rig
    const ambient = new THREE.AmbientLight(0xffe6b8, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1cf, 2.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const saffronRim = new THREE.DirectionalLight(0xff6b00, 2.6);
    saffronRim.position.set(-5, -3, 3);
    scene.add(saffronRim);

    const diyaPointLight = new THREE.PointLight(0xffb703, 5.5, 16);
    diyaPointLight.position.set(1.8, 0.2, 2.4);
    scene.add(diyaPointLight);

    // Shared Materials & Geometries for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.4,
      metalness: 0.88,
      roughness: 0.2,
    });
    const saffronMaterial = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0x9a3412,
      emissiveIntensity: 0.35,
      metalness: 0.72,
      roughness: 0.28,
    });
    const amberWireMaterial = new THREE.MeshStandardMaterial({
      color: 0xffb703,
      emissive: 0x5c1d05,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.24,
    });
    materials.push(goldMaterial, saffronMaterial, amberWireMaterial);

    // Sacred Mandala Centerpiece Group
    const mandalaGroup = new THREE.Group();
    const isDesktop = width >= 1024;
    mandalaGroup.position.set(isDesktop ? 2.15 : 0, isDesktop ? 0.05 : 0.55, isDesktop ? 0 : -1.2);
    mandalaGroup.scale.setScalar(isDesktop ? 1 : 0.78);
    scene.add(mandalaGroup);

    // 1. Central Sacred Torus Knot (Sri Yantra energy core)
    const knotGeo = new THREE.TorusKnotGeometry(0.86, 0.2, 160, 24, 2, 3);
    geometries.push(knotGeo);
    const knotMesh = new THREE.Mesh(knotGeo, goldMaterial);
    mandalaGroup.add(knotMesh);

    // 2. 12 Radial 3D Lotus Petals circling the core
    const petalGroup = new THREE.Group();
    const petalGeo = new THREE.ConeGeometry(0.18, 0.72, 6);
    petalGeo.scale(1.15, 1, 0.35);
    geometries.push(petalGeo);

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, i % 2 === 0 ? saffronMaterial : goldMaterial);
      petal.position.set(Math.cos(angle) * 1.62, Math.sin(angle) * 1.62, 0);
      petal.rotation.z = angle - Math.PI / 2;
      petal.rotation.x = 0.28;
      petalGroup.add(petal);
    }
    mandalaGroup.add(petalGroup);

    // 3. Counter-rotating Sri Chakra Orbital Torus Rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.032, 16, 110);
    const ringGeo2 = new THREE.TorusGeometry(2.58, 0.025, 16, 120);
    const ringGeo3 = new THREE.TorusGeometry(2.95, 0.018, 12, 120);
    geometries.push(ringGeo1, ringGeo2, ringGeo3);

    const ring1 = new THREE.Mesh(ringGeo1, goldMaterial);
    ring1.rotation.x = 0.45;
    ring1.rotation.y = 0.25;
    mandalaGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo2, saffronMaterial);
    ring2.rotation.x = -0.65;
    ring2.rotation.y = -0.35;
    mandalaGroup.add(ring2);

    const ring3 = new THREE.Mesh(ringGeo3, amberWireMaterial);
    ring3.rotation.x = 0.2;
    ring3.rotation.z = 0.5;
    mandalaGroup.add(ring3);

    // 4. Glowing Sacred Orbs Orbiting Ring 2
    const orbGeo = new THREE.IcosahedronGeometry(0.1, 1);
    geometries.push(orbGeo);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const orb = new THREE.Mesh(orbGeo, goldMaterial);
      orb.position.set(Math.cos(angle) * 2.58, Math.sin(angle) * 2.58, 0);
      ring2.add(orb);
    }

    // 5. 220 Floating 3D Diya Sparks / Saffron Particles
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const palette = [
      new THREE.Color(0xffd166),
      new THREE.Color(0xff8c1a),
      new THREE.Color(0xff6b00),
      new THREE.Color(0xfff1cf),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      speeds[i] = 0.25 + Math.random() * 0.55;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometries.push(particleGeo);

    const glowTexture = createGlowTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(particleMat);

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive Pointer & Scroll Tracking
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer || !entries[0]) return;
      const { width: w, height: h } = entries[0].contentRect;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const desktop = w >= 1024;
      mandalaGroup.position.set(desktop ? 2.15 : 0, desktop ? 0.05 : 0.55, desktop ? 0 : -1.2);
      mandalaGroup.scale.setScalar(desktop ? 1 : 0.78);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      const scrollRatio = Math.min(window.scrollY / 900, 1);

      if (!reduceMotion) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.05;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.05;

        camera.position.x = pointer.smoothX * 0.45;
        camera.position.y = 0.15 + pointer.smoothY * 0.3;
        camera.lookAt(0, 0, 0);

        knotMesh.rotation.x = elapsed * 0.24 + scrollRatio * 1.1;
        knotMesh.rotation.y = elapsed * 0.36;

        petalGroup.rotation.z = elapsed * 0.14;
        ring1.rotation.z = elapsed * 0.22;
        ring1.rotation.y = 0.25 + pointer.smoothX * 0.25;

        ring2.rotation.z = -elapsed * 0.18;
        ring2.rotation.x = -0.65 + pointer.smoothY * 0.22;

        ring3.rotation.y = elapsed * 0.12 + scrollRatio * 0.7;

        // Gentle flickering diya warm light
        diyaPointLight.intensity = 5.2 + Math.sin(elapsed * 5.5) * 0.65 + Math.cos(elapsed * 8.2) * 0.35;

        // Rising 3D saffron/gold sparks
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + speeds[i] * 0.012;
          const x = posAttr.getX(i) + Math.sin(elapsed * 0.7 + i) * 0.0025;
          if (y > 5.2) y = -5.2;
          posAttr.setXY(i, x, y);
        }
        posAttr.needsUpdate = true;
      }

      renderer?.render(scene, camera);
      if (!reduceMotion) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handlePointerMove);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      glowTexture?.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
