'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface JapaMalaCanvas3DProps {
  chantCount: number; // 0 to 108
  onTapBead?: () => void;
  isSoundMuted?: boolean;
}

/** Procedural Rudraksha texture generator with 5-Mukhi furrow lines and organic grain */
function createRudrakshaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Base deep rudraksha wood tone
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#5A260C');
  grad.addColorStop(0.5, '#7C3413');
  grad.addColorStop(1, '#4A1C06');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // 5 vertical Mukhi cleft grooves
  for (let m = 0; m < 5; m++) {
    const x = (m * 512) / 5 + 50;
    const furrowGrad = ctx.createLinearGradient(x - 16, 0, x + 16, 0);
    furrowGrad.addColorStop(0, 'rgba(35, 12, 4, 0)');
    furrowGrad.addColorStop(0.5, 'rgba(20, 6, 2, 0.95)');
    furrowGrad.addColorStop(1, 'rgba(35, 12, 4, 0)');
    ctx.fillStyle = furrowGrad;
    ctx.fillRect(x - 16, 0, 32, 512);
  }

  // Organic granulations & dots
  for (let i = 0; i < 2800; i++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;
    const radius = Math.random() * 2.2 + 0.6;
    const alpha = Math.random() * 0.4 + 0.1;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? `rgba(235, 140, 40, ${alpha})` : `rgba(25, 8, 2, ${alpha * 1.4})`;
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/** 3D Interactive WebGL Rudraksha Bead & 108 Rosary Ring */
export function JapaMalaCanvas3D({
  chantCount,
  onTapBead,
}: JapaMalaCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRotationY = useRef(0);
  const currentRotationY = useRef(0);
  const shockwaveScale = useRef(1);
  const shockwaveOpacity = useRef(0);

  // Trigger dynamic spin & shockwave when count changes
  useEffect(() => {
    targetRotationY.current += (Math.PI * 2) / 10;
    shockwaveScale.current = 1.1;
    shockwaveOpacity.current = 0.9;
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

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 4.2);
    camera.lookAt(0, 0, 0);

    // Illumination
    const ambientLight = new THREE.AmbientLight(0xffeedd, 1.4);
    scene.add(ambientLight);

    const mainSun = new THREE.DirectionalLight(0xffb703, 3.2);
    mainSun.position.set(3, 4, 3);
    scene.add(mainSun);

    const rimLight = new THREE.DirectionalLight(0xff7700, 2.0);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    const pointAura = new THREE.PointLight(0xff9e00, 2.5, 8);
    pointAura.position.set(0, 0, 1.5);
    scene.add(pointAura);

    // Central Root Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Procedural 5-Mukhi Rudraksha Bead
    const rudrakshaTexture = createRudrakshaTexture();
    const beadGeometry = new THREE.SphereGeometry(1.0, 48, 48);

    // Sculpt 5 organic furrow clefts directly into sphere vertices
    const posAttr = beadGeometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);

      const angle = Math.atan2(vz, vx);
      const furrow = Math.sin(angle * 5); // 5 Mukhi clefts
      const poleFlattening = 1.0 - Math.pow(Math.abs(vy), 3) * 0.22;
      const depression = 1.0 - Math.pow(Math.abs(furrow), 6) * 0.16;

      posAttr.setXYZ(i, vx * depression * poleFlattening, vy * 0.92, vz * depression * poleFlattening);
    }
    beadGeometry.computeVertexNormals();

    const beadMaterial = new THREE.MeshStandardMaterial({
      map: rudrakshaTexture,
      roughness: 0.58,
      metalness: 0.12,
      bumpMap: rudrakshaTexture,
      bumpScale: 0.08,
      color: 0xffffff,
    });
    const rudrakshaMesh = new THREE.Mesh(beadGeometry, beadMaterial);
    rootGroup.add(rudrakshaMesh);

    // 2. Sacred Golden Caps (Top & Bottom Kavach)
    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0xf5b700,
      metalness: 0.92,
      roughness: 0.22,
    });

    const createCap = (isTop: boolean) => {
      const capGroup = new THREE.Group();
      const capBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.44, 0.12, 32),
        capMaterial
      );
      capGroup.add(capBase);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.05, 16, 32),
        capMaterial
      );
      ring.rotation.x = Math.PI / 2;
      capGroup.add(ring);

      capGroup.position.y = isTop ? 0.92 : -0.92;
      if (!isTop) capGroup.rotation.x = Math.PI;
      return capGroup;
    };

    rootGroup.add(createCap(true));
    rootGroup.add(createCap(false));

    // 3. Sacred Red Silk Thread passing through
    const threadGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.2, 16);
    const threadMat = new THREE.MeshBasicMaterial({ color: 0xcc2200 });
    const threadMesh = new THREE.Mesh(threadGeo, threadMat);
    rootGroup.add(threadMesh);

    // 4. Meru Guru Bead at top
    const meruGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const meruMat = new THREE.MeshStandardMaterial({
      color: 0xffa500,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x662200,
    });
    const meruMesh = new THREE.Mesh(meruGeo, meruMat);
    meruMesh.position.y = 1.35;
    rootGroup.add(meruMesh);

    // 5. Circular 108 Micro Beads Rosary Ring in Orbit
    const rosaryGroup = new THREE.Group();
    scene.add(rosaryGroup);
    rosaryGroup.position.y = 0;

    const microBeadGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const defaultMicroMat = new THREE.MeshStandardMaterial({
      color: 0x7a3a16,
      roughness: 0.7,
      metalness: 0.1,
    });
    const chantedMicroMat = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0xd97706,
      emissiveIntensity: 0.8,
      metalness: 0.6,
      roughness: 0.3,
    });
    const activeMicroMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffb703,
      emissiveIntensity: 1.5,
      metalness: 0.9,
      roughness: 0.1,
    });

    const microMeshes: THREE.Mesh[] = [];
    const TOTAL_BEADS = 108;
    const RADIUS_X = 1.95;
    const RADIUS_Z = 1.85;

    for (let i = 0; i < TOTAL_BEADS; i++) {
      const theta = (i / TOTAL_BEADS) * Math.PI * 2;
      const mesh = new THREE.Mesh(microBeadGeo, defaultMicroMat);
      mesh.position.set(
        Math.cos(theta) * RADIUS_X,
        Math.sin(theta * 2) * 0.12 - 0.1,
        Math.sin(theta) * RADIUS_Z
      );
      rosaryGroup.add(mesh);
      microMeshes.push(mesh);
    }

    // 6. Expanding Golden Shockwave Ring (triggers on tap)
    const shockwaveGeo = new THREE.RingGeometry(0.9, 1.05, 64);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xffb703,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const shockwaveMesh = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    shockwaveMesh.rotation.x = Math.PI / 2;
    scene.add(shockwaveMesh);

    // 7. Ambient Sacred Floating Incense Sparkles
    const sparkCount = 80;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPositions[i * 3] = (Math.random() - 0.5) * 5;
      sparkPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xffc107,
      size: 0.05,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparkPoints);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer?.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth interpolation toward target rotation on Y
      currentRotationY.current += (targetRotationY.current - currentRotationY.current) * (reduceMotion ? 1 : 0.12);
      rootGroup.rotation.y = currentRotationY.current;

      // Subtle natural breathing oscillation
      if (!reduceMotion) {
        rootGroup.rotation.x = Math.sin(elapsed * 0.8) * 0.08;
        rootGroup.position.y = Math.sin(elapsed * 1.4) * 0.04;
        rosaryGroup.rotation.y += delta * 0.08; // slow cosmic orbit
      }

      // Update micro beads based on active count
      for (let i = 0; i < TOTAL_BEADS; i++) {
        if (i < chantCount) {
          microMeshes[i].material = chantedMicroMat;
          microMeshes[i].scale.setScalar(1.2);
        } else if (i === chantCount) {
          microMeshes[i].material = activeMicroMat;
          const pulse = 1.4 + Math.sin(elapsed * 10) * 0.3;
          microMeshes[i].scale.setScalar(pulse);
        } else {
          microMeshes[i].material = defaultMicroMat;
          microMeshes[i].scale.setScalar(1.0);
        }
      }

      // Shockwave animation
      if (shockwaveOpacity.current > 0.01) {
        shockwaveScale.current += delta * 4.5;
        shockwaveOpacity.current = Math.max(0, shockwaveOpacity.current - delta * 2.2);
        shockwaveMesh.scale.setScalar(shockwaveScale.current);
        shockwaveMat.opacity = shockwaveOpacity.current;
      } else {
        shockwaveMat.opacity = 0;
      }

      // Float sparks upward
      const positions = sparkGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += delta * 0.25;
        if (positions[i] > 2.5) positions[i] = -2.5;
      }
      sparkGeo.attributes.position.needsUpdate = true;

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer?.dispose();
      beadGeometry.dispose();
      beadMaterial.dispose();
      rudrakshaTexture.dispose();
      capMaterial.dispose();
      threadGeo.dispose();
      threadMat.dispose();
      meruGeo.dispose();
      meruMat.dispose();
      microBeadGeo.dispose();
      defaultMicroMat.dispose();
      chantedMicroMat.dispose();
      activeMicroMat.dispose();
      shockwaveGeo.dispose();
      shockwaveMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      if (container.contains(renderer?.domElement ?? null)) {
        container.removeChild(renderer!.domElement);
      }
    };
  }, [chantCount]);

  return (
    <div
      ref={containerRef}
      onClick={onTapBead}
      role="button"
      tabIndex={0}
      aria-label="Tap to count Japa Bead"
      className="relative w-full h-[360px] md:h-[420px] cursor-pointer touch-manipulation select-none flex items-center justify-center overflow-hidden rounded-3xl"
    >
      {/* Subtle radial aura behind WebGL canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18)_0%,rgba(180,83,9,0.06)_45%,transparent_75%)] pointer-events-none" />
      
      {/* Tap hint overlay */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-950/70 border border-amber-500/30 backdrop-blur-sm text-xs font-medium text-amber-200">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <span>Tap Rudraksha to Chant (+1)</span>
      </div>
    </div>
  );
}
