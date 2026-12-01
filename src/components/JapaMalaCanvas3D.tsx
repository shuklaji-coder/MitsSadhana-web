'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createGlowTexture } from './threeUtils';

interface JapaMalaCanvas3DProps {
  chantCount: number;
  onTapBead?: () => void;
}

/** Procedural 5-Mukhi Rudraksha seed texture with cleft grooves and organic grain. */
function createRudrakshaTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#5A260C');
  grad.addColorStop(0.5, '#7C3413');
  grad.addColorStop(1, '#4A1C06');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let m = 0; m < 5; m++) {
    const x = (m * size) / 5 + 50;
    const furrowGrad = ctx.createLinearGradient(x - 16, 0, x + 16, 0);
    furrowGrad.addColorStop(0, 'rgba(35, 12, 4, 0)');
    furrowGrad.addColorStop(0.5, 'rgba(20, 6, 2, 0.95)');
    furrowGrad.addColorStop(1, 'rgba(35, 12, 4, 0)');
    ctx.fillStyle = furrowGrad;
    ctx.fillRect(x - 16, 0, 32, size);
  }

  for (let i = 0; i < 2400; i++) {
    const px = Math.random() * size;
    const py = Math.random() * size;
    const radius = Math.random() * 2.1 + 0.6;
    const alpha = Math.random() * 0.38 + 0.1;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? `rgba(235, 140, 40, ${alpha})` : `rgba(25, 8, 2, ${alpha * 1.4})`;
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

/** Persistent WebGL 3D 5-Mukhi Rudraksha Bead & 108 Orbiting Rosary Ring. */
export function JapaMalaCanvas3D({ chantCount, onTapBead }: JapaMalaCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chantCountRef = useRef(chantCount);
  const targetRotationY = useRef(0);
  const currentRotationY = useRef(0);
  const shockwaveScale = useRef(1);
  const shockwaveOpacity = useRef(0);

  useEffect(() => {
    const prev = chantCountRef.current;
    chantCountRef.current = chantCount;
    if (chantCount !== prev) {
      targetRotationY.current += (Math.PI * 2) / 9;
      shockwaveScale.current = 1.05;
      shockwaveOpacity.current = 0.85;
    }
  }, [chantCount]);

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

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 4.2);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffeedd, 1.4));

    const mainSun = new THREE.DirectionalLight(0xffb703, 3.2);
    mainSun.position.set(3, 4, 3);
    scene.add(mainSun);

    const rimLight = new THREE.DirectionalLight(0xff6b00, 2.2);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    const pointAura = new THREE.PointLight(0xff9e00, 2.8, 10);
    pointAura.position.set(0, 0, 1.8);
    scene.add(pointAura);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculpted 5-Mukhi Rudraksha Main Bead
    const rudrakshaTexture = createRudrakshaTexture();
    const glowTexture = createGlowTexture();

    const beadGeometry = new THREE.SphereGeometry(1.0, 44, 44);
    const posAttr = beadGeometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const angle = Math.atan2(vz, vx);
      const furrow = Math.sin(angle * 5);
      const poleFlattening = 1.0 - Math.pow(Math.abs(vy), 3) * 0.22;
      const depression = 1.0 - Math.pow(Math.abs(furrow), 6) * 0.16;
      posAttr.setXYZ(i, vx * depression * poleFlattening, vy * 0.92, vz * depression * poleFlattening);
    }
    beadGeometry.computeVertexNormals();
    geometries.push(beadGeometry);

    const beadMaterial = new THREE.MeshStandardMaterial({
      map: rudrakshaTexture || undefined,
      bumpMap: rudrakshaTexture || undefined,
      bumpScale: 0.08,
      roughness: 0.56,
      metalness: 0.12,
      color: 0xffffff,
    });
    materials.push(beadMaterial);
    rootGroup.add(new THREE.Mesh(beadGeometry, beadMaterial));

    // 2. Temple Gold End Caps (Kavach)
    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.3,
      metalness: 0.9,
      roughness: 0.2,
    });
    const capCylinderGeo = new THREE.CylinderGeometry(0.38, 0.44, 0.12, 32);
    const capRingGeo = new THREE.TorusGeometry(0.42, 0.05, 16, 32);
    geometries.push(capCylinderGeo, capRingGeo);
    materials.push(capMaterial);

    [-1, 1].forEach((dir) => {
      const capGroup = new THREE.Group();
      capGroup.add(new THREE.Mesh(capCylinderGeo, capMaterial));
      const ring = new THREE.Mesh(capRingGeo, capMaterial);
      ring.rotation.x = Math.PI / 2;
      capGroup.add(ring);
      capGroup.position.y = dir * 0.92;
      if (dir < 0) capGroup.rotation.x = Math.PI;
      rootGroup.add(capGroup);
    });

    // 3. Sacred Saffron-Crimson Thread & Golden Meru Bead
    const threadGeo = new THREE.CylinderGeometry(0.038, 0.038, 3.1, 14);
    const threadMat = new THREE.MeshBasicMaterial({ color: 0xcc2200 });
    const meruGeo = new THREE.SphereGeometry(0.23, 24, 24);
    const meruMat = new THREE.MeshStandardMaterial({
      color: 0xffb703,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0x7c2d12,
    });
    geometries.push(threadGeo, meruGeo);
    materials.push(threadMat, meruMat);

    rootGroup.add(new THREE.Mesh(threadGeo, threadMat));
    const meruMesh = new THREE.Mesh(meruGeo, meruMat);
    meruMesh.position.y = 1.32;
    rootGroup.add(meruMesh);

    // 4. Orbiting 108 Micro Beads Ring
    const rosaryGroup = new THREE.Group();
    scene.add(rosaryGroup);

    const microBeadGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const defaultMicroMat = new THREE.MeshStandardMaterial({ color: 0x7a3a16, roughness: 0.7, metalness: 0.1 });
    const chantedMicroMat = new THREE.MeshStandardMaterial({
      color: 0xffb703,
      emissive: 0xd97706,
      emissiveIntensity: 0.8,
      metalness: 0.65,
      roughness: 0.28,
    });
    const activeMicroMat = new THREE.MeshStandardMaterial({
      color: 0xfff8ee,
      emissive: 0xffb703,
      emissiveIntensity: 1.5,
      metalness: 0.9,
      roughness: 0.1,
    });
    geometries.push(microBeadGeo);
    materials.push(defaultMicroMat, chantedMicroMat, activeMicroMat);

    const TOTAL_BEADS = 108;
    const microMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < TOTAL_BEADS; i++) {
      const theta = (i / TOTAL_BEADS) * Math.PI * 2;
      const mesh = new THREE.Mesh(microBeadGeo, defaultMicroMat);
      mesh.position.set(Math.cos(theta) * 1.95, Math.sin(theta * 2) * 0.12 - 0.1, Math.sin(theta) * 1.85);
      rosaryGroup.add(mesh);
      microMeshes.push(mesh);
    }

    // 5. Golden Mantra Shockwave Ring (triggers per bead tap)
    const shockwaveGeo = new THREE.RingGeometry(0.92, 1.08, 64);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    geometries.push(shockwaveGeo);
    materials.push(shockwaveMat);
    const shockwaveMesh = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    shockwaveMesh.rotation.x = Math.PI / 2;
    scene.add(shockwaveMesh);

    // 6. Floating Soft Radiant Incense Sparks
    const sparkCount = 90;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPositions[i * 3] = (Math.random() - 0.5) * 5;
      sparkPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xffd166,
      size: 0.16,
      map: glowTexture || undefined,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    geometries.push(sparkGeo);
    materials.push(sparkMat);
    scene.add(new THREE.Points(sparkGeo, sparkMat));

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
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const activeCount = chantCountRef.current;

      currentRotationY.current += (targetRotationY.current - currentRotationY.current) * (reduceMotion ? 1 : 0.14);
      rootGroup.rotation.y = currentRotationY.current;

      if (!reduceMotion) {
        rootGroup.rotation.x = Math.sin(elapsed * 0.8) * 0.08;
        rootGroup.position.y = Math.sin(elapsed * 1.4) * 0.04;
        rosaryGroup.rotation.y += delta * 0.09;
      }

      for (let i = 0; i < TOTAL_BEADS; i++) {
        if (i < activeCount) {
          microMeshes[i].material = chantedMicroMat;
          microMeshes[i].scale.setScalar(1.2);
        } else if (i === activeCount) {
          microMeshes[i].material = activeMicroMat;
          microMeshes[i].scale.setScalar(reduceMotion ? 1.4 : 1.4 + Math.sin(elapsed * 9) * 0.25);
        } else {
          microMeshes[i].material = defaultMicroMat;
          microMeshes[i].scale.setScalar(1.0);
        }
      }

      if (shockwaveOpacity.current > 0.01) {
        shockwaveScale.current += delta * 4.5;
        shockwaveOpacity.current = Math.max(0, shockwaveOpacity.current - delta * 2.2);
        shockwaveMesh.scale.setScalar(shockwaveScale.current);
        shockwaveMat.opacity = shockwaveOpacity.current;
      } else {
        shockwaveMat.opacity = 0;
      }

      if (!reduceMotion) {
        const positions = sparkGeo.attributes.position.array as Float32Array;
        for (let i = 1; i < positions.length; i += 3) {
          positions[i] += delta * 0.25;
          if (positions[i] > 2.4) positions[i] = -2.4;
        }
        sparkGeo.attributes.position.needsUpdate = true;
      }

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      rudrakshaTexture?.dispose();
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
      onClick={onTapBead}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTapBead?.();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Tap Rudraksha bead to count Japa chant"
      className="relative w-full h-[350px] md:h-[400px] cursor-pointer touch-manipulation select-none flex items-center justify-center overflow-hidden rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#FFD166]/60"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.2)_0%,rgba(180,83,9,0.06)_48%,transparent_75%)] pointer-events-none" />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#240B03]/85 border border-[#FFD166]/40 backdrop-blur-sm text-xs font-medium text-[#FFD166]">
        <span className="w-2 h-2 rounded-full bg-[#FF8C1A] animate-ping" />
        <span>Tap 3D Rudraksha Bead (+1)</span>
      </div>
    </div>
  );
}
