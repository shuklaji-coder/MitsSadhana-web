'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createGlowTexture } from './threeUtils';

/** Interactive Three.js 3D Sacred Havan Kund, Living Agni Flame & Orbiting Rudraksha Mala Halo. */
export function PanditHavanCanvas3D() {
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

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.9, 6.2);
    camera.lookAt(0, 0.1, 0);

    // Temple Fire Lighting Rig
    scene.add(new THREE.AmbientLight(0xffe4b5, 1.15));

    const keyLight = new THREE.DirectionalLight(0xfff1cf, 2.4);
    keyLight.position.set(3.5, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff5400, 2.2);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const agniLight = new THREE.PointLight(0xff8c1a, 8.0, 15);
    agniLight.position.set(0, 0.75, 0.4);
    scene.add(agniLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0x451a03,
      emissiveIntensity: 0.4,
      metalness: 0.85,
      roughness: 0.25,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0x92400e,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.16,
    });
    const rudrakshaMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      emissive: 0xd97706,
      emissiveIntensity: 0.28,
      metalness: 0.45,
      roughness: 0.52,
    });
    const outerFlameMat = new THREE.MeshBasicMaterial({
      color: 0xff5400,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const midFlameMat = new THREE.MeshBasicMaterial({
      color: 0xff9f1c,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const innerFlameMat = new THREE.MeshBasicMaterial({
      color: 0xfff3d1,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(copperMat, goldMat, rudrakshaMat, outerFlameMat, midFlameMat, innerFlameMat);

    const sanctuaryGroup = new THREE.Group();
    scene.add(sanctuaryGroup);

    // 1. Three-Tier Stepped Copper & Gold Havan Kund (Yajna Altar)
    const tiers = [
      { size: 1.05, height: 0.18, y: -0.92, mat: copperMat },
      { size: 1.5, height: 0.2, y: -0.72, mat: goldMat },
      { size: 1.98, height: 0.22, y: -0.5, mat: copperMat },
      { size: 2.18, height: 0.08, y: -0.35, mat: goldMat },
    ];
    const kundGroup = new THREE.Group();
    kundGroup.rotation.y = Math.PI / 4;
    tiers.forEach((t) => {
      const boxGeo = new THREE.BoxGeometry(t.size, t.height, t.size);
      geometries.push(boxGeo);
      const mesh = new THREE.Mesh(boxGeo, t.mat);
      mesh.position.y = t.y;
      kundGroup.add(mesh);
    });
    sanctuaryGroup.add(kundGroup);

    // 2. Living 3-Layer Sacred Agni Flame Core
    const agniGroup = new THREE.Group();
    agniGroup.position.y = -0.22;

    const outerFlameGeo = new THREE.ConeGeometry(0.46, 1.35, 16);
    outerFlameGeo.translate(0, 0.65, 0);
    const midFlameGeo = new THREE.ConeGeometry(0.32, 1.05, 16);
    midFlameGeo.translate(0, 0.52, 0);
    const innerFlameGeo = new THREE.ConeGeometry(0.18, 0.72, 14);
    innerFlameGeo.translate(0, 0.36, 0);
    geometries.push(outerFlameGeo, midFlameGeo, innerFlameGeo);

    const outerFlame = new THREE.Mesh(outerFlameGeo, outerFlameMat);
    const midFlame = new THREE.Mesh(midFlameGeo, midFlameMat);
    const innerFlame = new THREE.Mesh(innerFlameGeo, innerFlameMat);
    agniGroup.add(outerFlame, midFlame, innerFlame);

    const glowTexture = createGlowTexture();
    const fireHaloMat = new THREE.SpriteMaterial({
      map: glowTexture || undefined,
      color: 0xff8c1a,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(fireHaloMat);
    const fireHalo = new THREE.Sprite(fireHaloMat);
    fireHalo.position.set(0, 0.65, -0.15);
    fireHalo.scale.set(3.2, 3.2, 1);
    agniGroup.add(fireHalo);
    sanctuaryGroup.add(agniGroup);

    // 3. Orbiting 12-Bead Rudraksha & Golden Yantra Halo Ring
    const malaGroup = new THREE.Group();
    malaGroup.position.y = 0.25;
    malaGroup.rotation.set(1.18, 0.15, 0);

    const malaRingGeo = new THREE.TorusGeometry(1.75, 0.02, 12, 96);
    const beadGeo = new THREE.SphereGeometry(0.085, 12, 12);
    geometries.push(malaRingGeo, beadGeo);
    malaGroup.add(new THREE.Mesh(malaRingGeo, goldMat));

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bead = new THREE.Mesh(beadGeo, i % 3 === 0 ? goldMat : rudrakshaMat);
      bead.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0);
      malaGroup.add(bead);
    }
    sanctuaryGroup.add(malaGroup);

    // 4. 140 Rising Sacred Havan Ahuti Embers
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const progress = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const palette = [
      new THREE.Color(0xffd166),
      new THREE.Color(0xff6b00),
      new THREE.Color(0xfff1cf),
    ];

    for (let i = 0; i < particleCount; i++) {
      progress[i] = Math.random();
      speeds[i] = 0.22 + Math.random() * 0.45;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometries.push(particleGeo);

    const particleMat = new THREE.PointsMaterial({
      size: 0.19,
      map: glowTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(particleMat);
    sanctuaryGroup.add(new THREE.Points(particleGeo, particleMat));

    // Interactive Pointer Tracking
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    container.addEventListener('mousemove', handlePointerMove, { passive: true });
    container.addEventListener('mouseleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer || !entries[0]) return;
      const { width: w, height: h } = entries[0].contentRect;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (!reduceMotion) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.06;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.06;

        sanctuaryGroup.rotation.y = pointer.smoothX * 0.35 + Math.sin(elapsed * 0.35) * 0.12;
        sanctuaryGroup.rotation.x = pointer.smoothY * 0.15;

        // Flickering Living Agni Flame Tongues
        outerFlame.scale.set(
          1 + Math.sin(elapsed * 7.2) * 0.08,
          1 + Math.cos(elapsed * 6.4) * 0.14,
          1 + Math.sin(elapsed * 6.8) * 0.08
        );
        outerFlame.rotation.z = Math.sin(elapsed * 5.2) * 0.07;

        midFlame.scale.set(
          1 + Math.cos(elapsed * 8.5) * 0.1,
          1 + Math.sin(elapsed * 7.5) * 0.16,
          1
        );
        midFlame.rotation.z = Math.cos(elapsed * 6.1) * 0.09;

        innerFlame.scale.y = 1 + Math.sin(elapsed * 10.5) * 0.18;
        fireHalo.scale.setScalar(3.1 + Math.sin(elapsed * 5.5) * 0.25);
        agniLight.intensity = 7.6 + Math.sin(elapsed * 7.0) * 1.4 + Math.cos(elapsed * 11.0) * 0.8;

        // Orbiting Rudraksha & Golden Yantra Ring
        malaGroup.rotation.z = elapsed * 0.32;

        // Ascending Havan Ahuti Sparks
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          progress[i] = (progress[i] + delta * speeds[i] * 0.55) % 1;
          const t = progress[i];
          const spiral = i * 2.1 + elapsed * 1.2;
          const spread = 0.22 + t * 1.25;
          posAttr.setXYZ(
            i,
            Math.cos(spiral) * spread,
            -0.25 + t * 2.9,
            Math.sin(spiral) * spread
          );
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
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mouseleave', handlePointerLeave);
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

  return <div ref={containerRef} className="w-full h-full min-h-[290px] sm:min-h-[340px]" />;
}
