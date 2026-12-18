import {
  BufferAttribute,
  BufferGeometry,
  Euler,
  ExtrudeGeometry,
  Matrix3,
  Matrix4,
  OctahedronGeometry,
  Path,
  Shape,
  Vector3,
} from 'three';

export const LAUNCHLINK_MODEL_SIZE = 7;

function createOctagonRingShape(outerR: number, innerR: number, sides = 8): Shape {
  const shape = new Shape();
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const x = Math.cos(a) * outerR;
    const y = Math.sin(a) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  const hole = new Path();
  for (let i = sides; i >= 0; i--) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const x = Math.cos(a) * innerR;
    const y = Math.sin(a) * innerR;
    if (i === sides) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  shape.holes.push(hole);
  return shape;
}

function createBeveledRing(
  outerR: number,
  innerR: number,
  depth: number,
  bevel: number,
  rotation: [number, number, number],
): BufferGeometry {
  const shape = createOctagonRingShape(outerR, innerR, 8);
  const geom = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 1,
  });
  geom.translate(0, 0, -depth / 2);

  const nonIndexed = geom.index ? geom.toNonIndexed() : geom;
  if (geom.index) geom.dispose();

  const mat = new Matrix4().makeRotationFromEuler(new Euler(rotation[0], rotation[1], rotation[2]));
  const normMat = new Matrix3().getNormalMatrix(mat);
  const pos = nonIndexed.getAttribute('position') as BufferAttribute;
  const norm = nonIndexed.getAttribute('normal') as BufferAttribute;
  const v = new Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(mat);
    pos.setXYZ(i, v.x, v.y, v.z);
    v.fromBufferAttribute(norm, i).applyMatrix3(normMat).normalize();
    norm.setXYZ(i, v.x, v.y, v.z);
  }

  return nonIndexed;
}

function mergeNonIndexed(parts: BufferGeometry[]): BufferGeometry {
  let totalVerts = 0;
  for (const part of parts) {
    totalVerts += part.getAttribute('position').count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const part of parts) {
    const pos = part.getAttribute('position') as BufferAttribute;
    const norm = part.getAttribute('normal') as BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const idx = (offset + i) * 3;
      positions[idx] = pos.getX(i);
      positions[idx + 1] = pos.getY(i);
      positions[idx + 2] = pos.getZ(i);
      normals[idx] = norm.getX(i);
      normals[idx + 1] = norm.getY(i);
      normals[idx + 2] = norm.getZ(i);
    }
    offset += pos.count;
    part.dispose();
  }

  const merged = new BufferGeometry();
  merged.setAttribute('position', new BufferAttribute(positions, 3));
  merged.setAttribute('normal', new BufferAttribute(normals, 3));
  return merged;
}

/**
 * Bespoke LaunchLink interlocking architectural assembly:
 * two precision-beveled octagonal structural rings linked around a faceted octahedral core.
 */
export function buildLaunchLinkGeometry(): BufferGeometry {
  const outerRing = createBeveledRing(3.15, 2.15, 0.56, 0.14, [0.22, -0.32, 0.12]);
  const innerRing = createBeveledRing(2.35, 1.48, 0.52, 0.12, [Math.PI / 2.55, Math.PI / 4.2, -0.24]);

  const rawCore = new OctahedronGeometry(1.02, 0);
  const core = rawCore.index ? rawCore.toNonIndexed() : rawCore;
  if (rawCore.index) rawCore.dispose();
  core.computeVertexNormals();

  const coreMat = new Matrix4().makeRotationFromEuler(new Euler(0.45, 0.72, 0.2));
  const coreNormMat = new Matrix3().getNormalMatrix(coreMat);
  const cPos = core.getAttribute('position') as BufferAttribute;
  const cNorm = core.getAttribute('normal') as BufferAttribute;
  const tmp = new Vector3();

  for (let i = 0; i < cPos.count; i++) {
    tmp.fromBufferAttribute(cPos, i).applyMatrix4(coreMat);
    cPos.setXYZ(i, tmp.x, tmp.y, tmp.z);
    tmp.fromBufferAttribute(cNorm, i).applyMatrix3(coreNormMat).normalize();
    cNorm.setXYZ(i, tmp.x, tmp.y, tmp.z);
  }

  return mergeNonIndexed([outerRing, innerRing, core]);
}

