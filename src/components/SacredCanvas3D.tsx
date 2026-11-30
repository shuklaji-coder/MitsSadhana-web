'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createOmShapes } from './omGeometry';

/** Creates a soft radial saffron-gold glow texture for aura halos and floating diya embers. */
function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, 'rgba(255, 250, 230, 1)');
  gradient.addColorStop(0.22, 'rgba(255, 209, 102, 0.88)');
  gradient.addColorStop(0.55, 'rgba(255, 107, 0, 0.35)');
  gradient.addColorStop(1, 'rgba(255, 107, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Places a radial ring of identical oriented meshes onto a parent group. */
function populateRadialRing(
  parent: THREE.Group,
  count: number,
  radius: number,
  geometry: THREE.BufferGeometry,
  pickMaterial: (index: number) => THREE.Material,
  tiltX: number,
  zOffset: number
): THREE.Mesh[] {
  const created: THREE.Mesh[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const mesh = new THREE.Mesh(geometry, pickMaterial(i));
    mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, zOffset);
    mesh.rotation.z = angle - Math.PI / 2;
    mesh.rotation.x = tiltX;
    parent.add(mesh);
    created.push(mesh);
  }
  return created;
}

/** Real-time interactive Three.js 3D Golden Om, Naad sound-wave ripples, lotus petals & Sri Chakra rings. */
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
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 7.6);

    // Warm Temple Lighting Rig centered around the 3D Om Sanctuary
    scene.add(new THREE.AmbientLight(0xffe6b8, 1.35));

    const keyLight = new THREE.DirectionalLight(0xfff4d6, 3.0);
    keyLight.position.set(3.8, 4.8, 6.2);
    scene.add(keyLight);

    const saffronRim = new THREE.DirectionalLight(0xff5400, 2.8);
    saffronRim.position.set(-5.0, -2.8, 3.2);
    scene.add(saffronRim);

    const diyaPointLight = new THREE.PointLight(0xffb703, 6.0, 18);
    diyaPointLight.position.set(2.0, 0.15, 2.6);
    scene.add(diyaPointLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const omFaceMat = new THREE.MeshStandardMaterial({
      color: 0xffe49e,
      emissive: 0xc2410c,
      emissiveIntensity: 0.55,
      metalness: 0.88,
      roughness: 0.16,
    });
    const omBevelMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0xff5400,
      emissiveIntensity: 0.72,
      metalness: 0.72,
      roughness: 0.24,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.42,
      metalness: 0.88,
      roughness: 0.2,
    });
    const saffronMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0x9a3412,
      emissiveIntensity: 0.38,
      metalness: 0.74,
      roughness: 0.26,
    });
    const amberWireMat = new THREE.MeshStandardMaterial({
      color: 0xffb703,
      emissive: 0x5c1d05,
      emissiveIntensity: 0.46,
      metalness: 0.85,
      roughness: 0.22,
    });
    materials.push(omFaceMat, omBevelMat, goldMat, saffronMat, amberWireMat);

    // Master Sanctuary Group (right stage on desktop, centered backdrop on mobile)
    const mandalaGroup = new THREE.Group();
    const applyLayout = (w: number) => {
      const desktop = w >= 1024;
      mandalaGroup.position.set(desktop ? 2.15 : 0, desktop ? 0.02 : 0.45, desktop ? 0 : -1.1);
      mandalaGroup.scale.setScalar(desktop ? 0.96 : 0.72);
    };
    applyLayout(width);
    scene.add(mandalaGroup);

    // 1. Sculpted 3D Beveled Golden "ॐ" Centerpiece (front stays oriented cleanly toward viewer)
    const omGroup = new THREE.Group();
    const omGeo = new THREE.ExtrudeGeometry(createOmShapes(), {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.036,
      bevelSegments: 3,
      curveSegments: 10,
    });
    omGeo.translate(0, 0, -0.11);
    geometries.push(omGeo);

    const omMesh = new THREE.Mesh(omGeo, [omFaceMat, omBevelMat]);
    omMesh.scale.setScalar(1.08);
    omGroup.add(omMesh);
    mandalaGroup.add(omGroup);

    // 2. Luminous Surya Prabhavali Halo & 16 Radiant Sunbeams behind ॐ
    const glowTexture = createGlowTexture();
    const haloMat = new THREE.SpriteMaterial({
      map: glowTexture || undefined,
      color: 0xffb703,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(haloMat);
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.position.set(0, 0, -0.35);
    haloSprite.scale.set(4.8, 4.8, 1);
    mandalaGroup.add(haloSprite);

    const coronaGroup = new THREE.Group();
    const rayGeo = new THREE.ConeGeometry(0.055, 0.85, 4);
    geometries.push(rayGeo);
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(rayMat);
    populateRadialRing(coronaGroup, 16, 1.48, rayGeo, () => rayMat, 0, -0.45);
    mandalaGroup.add(coronaGroup);

    // 3. Naad Brahma: 4 Expanding 3D Cosmic Om Sound-Wave Ripples
    const waveGeo = new THREE.TorusGeometry(1, 0.015, 12, 96);
    geometries.push(waveGeo);
    const naadWaves: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
    for (let i = 0; i < 4; i++) {
      const waveMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xffd166 : 0xff8c1a,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      materials.push(waveMat);
      const waveMesh = new THREE.Mesh(waveGeo, waveMat);
      mandalaGroup.add(waveMesh);
      naadWaves.push({ mesh: waveMesh, mat: waveMat });
    }

    // 4. Dual-Tier Blooming 3D Padma (Inner 8 Gold + Outer 12 Saffron Petals)
    const innerPetalGroup = new THREE.Group();
    const outerPetalGroup = new THREE.Group();
    const innerPetalGeo = new THREE.ConeGeometry(0.14, 0.56, 6);
    innerPetalGeo.scale(1.1, 1, 0.32);
    const outerPetalGeo = new THREE.ConeGeometry(0.19, 0.74, 6);
    outerPetalGeo.scale(1.18, 1, 0.34);
    geometries.push(innerPetalGeo, outerPetalGeo);

    const innerPetals = populateRadialRing(innerPetalGroup, 8, 1.32, innerPetalGeo, () => goldMat, 0.34, -0.42);
    const outerPetals = populateRadialRing(
      outerPetalGroup,
      12,
      1.78,
      outerPetalGeo,
      (i) => (i % 2 === 0 ? saffronMat : goldMat),
      0.26,
      -0.55
    );
    mandalaGroup.add(innerPetalGroup, outerPetalGroup);

    // 5. Three Counter-Rotating Sri-Chakra Orbital Rings + 10 Glowing Ashta-Siddhi Orbs
    const ringGeo1 = new THREE.TorusGeometry(2.24, 0.032, 16, 110);
    const ringGeo2 = new THREE.TorusGeometry(2.66, 0.025, 16, 120);
    const ringGeo3 = new THREE.TorusGeometry(3.04, 0.018, 12, 120);
    const orbGeo = new THREE.IcosahedronGeometry(0.095, 1);
    geometries.push(ringGeo1, ringGeo2, ringGeo3, orbGeo);

    const ring1 = new THREE.Mesh(ringGeo1, goldMat);
    ring1.rotation.set(0.45, 0.25, 0);
    const ring2 = new THREE.Mesh(ringGeo2, saffronMat);
    ring2.rotation.set(-0.62, -0.35, 0);
    const ring3 = new THREE.Mesh(ringGeo3, amberWireMat);
    ring3.rotation.set(0.22, 0, 0.48);
    mandalaGroup.add(ring1, ring2, ring3);

    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const orb = new THREE.Mesh(orbGeo, goldMat);
      orb.position.set(Math.cos(angle) * 2.66, Math.sin(angle) * 2.66, 0);
      ring2.add(orb);
    }

    // 6. 260 Rising Pradakshina Diya Sparks & Golden Embers
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const palette = [
      new THREE.Color(0xffd166),
      new THREE.Color(0xff8c1a),
      new THREE.Color(0xff5400),
      new THREE.Color(0xfff1cf),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      speeds[i] = 0.25 + Math.random() * 0.6;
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
      size: 0.23,
      map: glowTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(particleMat);
    scene.add(new THREE.Points(particleGeo, particleMat));

    // Interactive Pointer, Scroll & Tap-to-Resonate Burst State
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    let pulseBurst = 0;

    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleClickPulse = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) return;
      const rect = container.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pulseBurst = 1.0;
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClickPulse);

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer || !entries[0]) return;
      const { width: w, height: h } = entries[0].contentRect;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      applyLayout(w);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      const scrollRatio = Math.min(window.scrollY / 900, 1);

      if (!reduceMotion) {
        pulseBurst = Math.max(0, pulseBurst - 0.018);

        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.055;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.055;

        camera.position.x = pointer.smoothX * 0.42;
        camera.position.y = 0.12 + pointer.smoothY * 0.28;
        camera.lookAt(0, 0, 0);

        // Sacred 3D Om stays front-facing & legible while showcasing depth & saffron bevels
        omGroup.position.y = Math.sin(elapsed * 1.15) * 0.11;
        omGroup.rotation.y = Math.sin(elapsed * 0.58) * 0.32 + pointer.smoothX * 0.42;
        omGroup.rotation.x = Math.cos(elapsed * 0.46) * 0.07 + pointer.smoothY * 0.22;
        const breathe = 1 + Math.sin(elapsed * 1.4) * 0.03 + pulseBurst * 0.08;
        omGroup.scale.setScalar(breathe);

        // Radiant Surya Prabhavali Halo & Flare
        const haloScale = 4.8 + Math.sin(elapsed * 1.4) * 0.42 + pulseBurst * 1.5;
        haloSprite.scale.set(haloScale, haloScale, 1);
        haloMat.opacity = 0.65 + Math.sin(elapsed * 1.4) * 0.12 + pulseBurst * 0.28;
        coronaGroup.rotation.z = -elapsed * 0.11 - pulseBurst * 0.4;

        // Concentric Expanding Naad Brahma Sound Ripples
        naadWaves.forEach((wave, idx) => {
          const phase = (elapsed * 0.28 + idx * 0.25) % 1;
          const eased = 1 - Math.pow(1 - phase, 2.2);
          wave.mesh.scale.setScalar(0.72 + eased * 2.55);
          wave.mesh.position.z = -0.15 + phase * 0.55;
          wave.mat.opacity = Math.sin(phase * Math.PI) * (0.45 + pulseBurst * 0.42);
        });

        // Blooming Padma Petals + Sri-Chakra Orbits
        const petalBreath = Math.sin(elapsed * 1.15) * 0.08;
        innerPetalGroup.rotation.z = elapsed * 0.18;
        outerPetalGroup.rotation.z = -elapsed * 0.12;
        innerPetals.forEach((p) => {
          p.rotation.x = 0.34 + petalBreath;
        });
        outerPetals.forEach((p) => {
          p.rotation.x = 0.26 - petalBreath * 0.8;
        });

        ring1.rotation.z = elapsed * 0.22;
        ring1.rotation.y = 0.25 + pointer.smoothX * 0.25 + scrollRatio * 0.4;
        ring2.rotation.z = -elapsed * 0.18;
        ring2.rotation.x = -0.62 + pointer.smoothY * 0.22;
        ring3.rotation.y = elapsed * 0.14 + scrollRatio * 0.75;

        // Flickering Temple Diya PointLight + Pranava Burst Flare
        diyaPointLight.intensity =
          5.6 + Math.sin(elapsed * 5.2) * 0.7 + Math.cos(elapsed * 8.1) * 0.35 + pulseBurst * 6.5;

        // Rising Saffron Sparks with gentle spiral drift
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + speeds[i] * (0.012 + pulseBurst * 0.018);
          const x = posAttr.getX(i) + Math.sin(elapsed * 0.75 + i) * 0.0028;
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
      window.removeEventListener('click', handleClickPulse);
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
