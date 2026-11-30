import * as THREE from 'three';

/** Creates a soft radial saffron-gold glow texture for aura halos and WebGL particle sprites. */
export function createGlowTexture(): THREE.CanvasTexture | null {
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

/** Places a radial ring of oriented meshes onto a parent Three.js group. */
export function populateRadialRing(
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
