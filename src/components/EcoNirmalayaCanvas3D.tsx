'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createGlowTexture, populateRadialRing } from './threeUtils';

export type EcoStage = 'collect' | 'transform' | 'karma';

interface EcoNirmalayaCanvas3DProps {
  stage: EcoStage;
}

const STAGE_TARGET_COLORS: Record<EcoStage, { halo: number; orbEmissive: number; light: number }> = {
  collect: { halo: 0xff8c1a, orbEmissive: 0xd97706, light: 0xffb703 },
  transform: { halo: 0x34d399, orbEmissive: 0x059669, light: 0x6ee7b7 },
  karma: { halo: 0xffd166, orbEmissive: 0xea580c, light: 0xffe08a },
};

/** Interactive Three.js 3D Sacred Kalash, Recycle Chakra Arcs & Stage-Responsive Particle Vortex. */
export function EcoNirmalayaCanvas3D({ stage }: EcoNirmalayaCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<EcoStage>(stage);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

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

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.8);

    // Temple + Botanical Lighting Rig
    scene.add(new THREE.AmbientLight(0xffe8c2, 1.4));

    const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.8);
    keyLight.position.set(3.5, 5, 5);
    scene.add(keyLight);

    const ecoRimLight = new THREE.DirectionalLight(0x34d399, 1.9);
    ecoRimLight.position.set(-4.5, -2.5, 3);
    scene.add(ecoRimLight);

    const coreLight = new THREE.PointLight(0xffb703, 5.5, 16);
    coreLight.position.set(0, 0.9, 1.8);
    scene.add(coreLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0x92400e,
      emissiveIntensity: 0.45,
      metalness: 0.88,
      roughness: 0.18,
    });
    const saffronMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0x9a3412,
      emissiveIntensity: 0.45,
      metalness: 0.72,
      roughness: 0.25,
    });
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x065f46,
      emissiveIntensity: 0.55,
      metalness: 0.65,
      roughness: 0.24,
    });
    const gemCoreMat = new THREE.MeshStandardMaterial({
      color: 0xffe49e,
      emissive: 0xd97706,
      emissiveIntensity: 0.78,
      metalness: 0.82,
      roughness: 0.15,
    });
    const gemWireMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    materials.push(goldMat, saffronMat, emeraldMat, gemCoreMat, gemWireMat);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculpted Sacred Brass Kalash Vessel (LatheGeometry)
    const kalashProfile = [
      new THREE.Vector2(0.01, -1.05),
      new THREE.Vector2(0.46, -1.05),
      new THREE.Vector2(0.52, -0.94),
      new THREE.Vector2(0.32, -0.82),
      new THREE.Vector2(0.68, -0.52),
      new THREE.Vector2(0.84, -0.22),
      new THREE.Vector2(0.66, 0.08),
      new THREE.Vector2(0.38, 0.24),
      new THREE.Vector2(0.48, 0.4),
      new THREE.Vector2(0.58, 0.46),
      new THREE.Vector2(0.42, 0.46),
    ];
    const kalashGeo = new THREE.LatheGeometry(kalashProfile, 36);
    geometries.push(kalashGeo);
    const kalashMesh = new THREE.Mesh(kalashGeo, goldMat);
    kalashMesh.position.y = -0.35;
    rootGroup.add(kalashMesh);

    // 2. Eight Sacred Petals Cradling the Kalash Rim
    const rimPetalTilt = new THREE.Group();
    rimPetalTilt.position.y = 0.08;
    rimPetalTilt.rotation.x = -Math.PI / 2 + 0.12;
    const rimPetalGroup = new THREE.Group();
    const petalGeo = new THREE.ConeGeometry(0.16, 0.54, 6);
    petalGeo.scale(1.15, 1, 0.34);
    geometries.push(petalGeo);
    const rimPetals = populateRadialRing(
      rimPetalGroup,
      8,
      0.56,
      petalGeo,
      (i) => (i % 2 === 0 ? emeraldMat : saffronMat),
      0.55,
      0
    );
    rimPetalTilt.add(rimPetalGroup);
    rootGroup.add(rimPetalTilt);

    // 3. Levitating Pavitra Karma Core Orb + Geodesic Cage
    const karmaGroup = new THREE.Group();
    karmaGroup.position.y = 0.72;
    const gemCoreGeo = new THREE.IcosahedronGeometry(0.34, 1);
    const gemWireGeo = new THREE.IcosahedronGeometry(0.5, 1);
    geometries.push(gemCoreGeo, gemWireGeo);
    const gemCore = new THREE.Mesh(gemCoreGeo, gemCoreMat);
    const gemWire = new THREE.Mesh(gemWireGeo, gemWireMat);
    karmaGroup.add(gemCore, gemWire);
    rootGroup.add(karmaGroup);

    // Soft Halo behind Core
    const glowTexture = createGlowTexture();
    const haloMat = new THREE.SpriteMaterial({
      map: glowTexture || undefined,
      color: 0xff8c1a,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(haloMat);
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.position.set(0, 0.45, -0.4);
    haloSprite.scale.set(4.1, 4.1, 1);
    rootGroup.add(haloSprite);

    // 4. Three-Arc Sacred Eco-Recycle Chakra Ring + Directional 3D Chevrons
    const chakraRingGroup = new THREE.Group();
    chakraRingGroup.position.y = 0.12;
    chakraRingGroup.rotation.set(0.24, -0.15, 0);

    const arcGeo = new THREE.TorusGeometry(1.96, 0.045, 14, 48, Math.PI * 0.52);
    const arrowGeo = new THREE.ConeGeometry(0.13, 0.32, 12);
    geometries.push(arcGeo, arrowGeo);

    const ringMaterials = [saffronMat, emeraldMat, goldMat];
    for (let i = 0; i < 3; i++) {
      const segmentGroup = new THREE.Group();
      segmentGroup.rotation.z = (i / 3) * Math.PI * 2;
      const mat = ringMaterials[i];
      const arc = new THREE.Mesh(arcGeo, mat);
      const tipAngle = Math.PI * 0.52;
      const arrow = new THREE.Mesh(arrowGeo, mat);
      arrow.position.set(Math.cos(tipAngle) * 1.96, Math.sin(tipAngle) * 1.96, 0);
      arrow.rotation.z = tipAngle;
      segmentGroup.add(arc, arrow);
      chakraRingGroup.add(segmentGroup);
    }

    const outerSlenderGeo = new THREE.TorusGeometry(2.34, 0.016, 12, 100);
    geometries.push(outerSlenderGeo);
    const outerSlender = new THREE.Mesh(outerSlenderGeo, goldMat);
    outerSlender.rotation.set(0.55, 0.3, 0);
    chakraRingGroup.add(outerSlender);
    rootGroup.add(chakraRingGroup);

    // 5. 180 Stage-Responsive Sacred Particles (Collect -> Transform -> Karma)
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const palette = [
      new THREE.Color(0xffd166),
      new THREE.Color(0xff8c1a),
      new THREE.Color(0x34d399),
      new THREE.Color(0xfff1cf),
    ];

    for (let i = 0; i < particleCount; i++) {
      phases[i] = Math.random();
      speeds[i] = 0.25 + Math.random() * 0.45;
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
      size: 0.21,
      map: glowTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(particleMat);
    rootGroup.add(new THREE.Points(particleGeo, particleMat));

    // Pointer Interaction over Canvas Wrapper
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
      rootGroup.scale.setScalar(w < 420 ? 0.85 : 1);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const targetColor = new THREE.Color();

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const activeStage = stageRef.current;
      const stageCfg = STAGE_TARGET_COLORS[activeStage];

      if (!reduceMotion) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.06;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.06;

        rootGroup.rotation.y = pointer.smoothX * 0.38;
        rootGroup.rotation.x = pointer.smoothY * 0.22;

        // Smooth stage lighting & aura color blend
        targetColor.setHex(stageCfg.halo);
        haloMat.color.lerp(targetColor, 0.05);
        targetColor.setHex(stageCfg.orbEmissive);
        gemCoreMat.emissive.lerp(targetColor, 0.05);
        targetColor.setHex(stageCfg.light);
        coreLight.color.lerp(targetColor, 0.05);

        // Rotate Eco-Recycle Chakra Rings (CCW matching forward arrowhead tangents)
        const chakraSpeed = activeStage === 'karma' ? 0.52 : activeStage === 'transform' ? 0.36 : 0.28;
        chakraRingGroup.rotation.z = elapsed * chakraSpeed;
        outerSlender.rotation.z = -elapsed * 0.4;

        // Breathe Rim Lotus Petals & Float Karma Core
        rimPetalGroup.rotation.z = elapsed * 0.22;
        const petalWave = Math.sin(elapsed * 1.5) * 0.1;
        rimPetals.forEach((p) => {
          p.rotation.x = 0.55 + petalWave;
        });

        karmaGroup.position.y = 0.72 + Math.sin(elapsed * 1.7) * 0.1;
        gemCore.rotation.y = elapsed * 0.9;
        gemCore.rotation.x = elapsed * 0.55;
        gemWire.rotation.y = -elapsed * 0.65;
        const haloPulse = 4.0 + Math.sin(elapsed * 1.8) * 0.35;
        haloSprite.scale.set(haloPulse, haloPulse, 1);

        // Update 180 Sacred Particles per Selected Stage
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          phases[i] = (phases[i] + delta * speeds[i] * 0.55) % 1;
          const t = phases[i];
          const baseAngle = i * 2.39996 + elapsed * (activeStage === 'transform' ? 1.15 : 0.65);

          let px = 0;
          let py = 0;
          let pz = 0;

          if (activeStage === 'collect') {
            // Spiral dried flowers down into Sacred Kalash mouth
            const radius = 2.6 * (1 - t * 0.85);
            px = Math.cos(baseAngle) * radius;
            py = 2.1 - t * 2.1;
            pz = Math.sin(baseAngle) * radius;
          } else if (activeStage === 'transform') {
            // Rise golden-emerald dhoop fragrance spirals from Kalash center
            const radius = 0.35 + Math.sin(t * Math.PI) * 1.45;
            px = Math.cos(baseAngle) * radius;
            py = 0.1 + t * 2.55;
            pz = Math.sin(baseAngle) * radius;
          } else {
            // Radiate celebratory Karma blessing orbs outward
            const radius = 0.45 + t * 2.65;
            const elevation = Math.sin(i * 1.7) * 1.35 * (0.3 + t * 0.7);
            px = Math.cos(baseAngle) * radius;
            py = 0.45 + elevation;
            pz = Math.sin(baseAngle) * radius;
          }

          posAttr.setXYZ(i, px, py, pz);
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

  return <div ref={containerRef} className="w-full h-full min-h-[340px] sm:min-h-[420px] cursor-grab" />;
}
