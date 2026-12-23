import * as THREE from "three";

export type DiamondCutType =
  | "round"
  | "emerald"
  | "princess"
  | "oval"
  | "pear"
  | "marquise"
  | "heart"
  | "cushion";

/**
 * Helper to push a triangle with outward-facing winding check.
 * Given center reference point (0, 0, 0), ensures normal points away from origin.
 */
function pushOutwardTriangle(
  positions: number[],
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3
) {
  const ab = new THREE.Vector3().subVectors(b, a);
  const ac = new THREE.Vector3().subVectors(c, a);
  const normal = new THREE.Vector3().crossVectors(ab, ac);
  const centroid = new THREE.Vector3()
    .add(a)
    .add(b)
    .add(c)
    .multiplyScalar(1 / 3);

  if (normal.dot(centroid) < 0) {
    positions.push(a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z);
  } else {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  }
}

function finalizeGeometry(positions: number[]): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

/**
 * Mathematically modeled 57-facet Tolkowsky Ideal Round Brilliant Cut.
 * Proportions: Table 56%, Crown height 16%, Girdle 2.5%, Pavilion depth 43%.
 */
export function createRoundBrilliantGeometry(): THREE.BufferGeometry {
  const positions: number[] = [];
  const R = 1.05;
  const rTable = R * 0.56;
  const rStarMid = R * 0.78;
  const yTable = 0.34;
  const yStarMid = 0.19;
  const yGirdleTop = 0.025;
  const yGirdleBot = -0.025;
  const yPavMid = -0.44;
  const yCulet = -0.88;
  const rPavMid = R * 0.52;

  const segments = 8;
  const step = (Math.PI * 2) / segments;
  const halfStep = step / 2;
  const quarterStep = step / 4;

  const tableCenter = new THREE.Vector3(0, yTable, 0);
  const culetPoint = new THREE.Vector3(0, yCulet, 0);

  const tableVerts: THREE.Vector3[] = [];
  const starVerts: THREE.Vector3[] = [];
  const girdleTop16: THREE.Vector3[] = [];
  const girdleBot16: THREE.Vector3[] = [];
  const pavMidVerts: THREE.Vector3[] = [];

  for (let i = 0; i < segments; i++) {
    const a = i * step;
    const aHalf = a + halfStep;

    tableVerts.push(
      new THREE.Vector3(Math.cos(a) * rTable, yTable, Math.sin(a) * rTable)
    );
    starVerts.push(
      new THREE.Vector3(
        Math.cos(aHalf) * rStarMid,
        yStarMid,
        Math.sin(aHalf) * rStarMid
      )
    );
    pavMidVerts.push(
      new THREE.Vector3(
        Math.cos(aHalf) * rPavMid,
        yPavMid,
        Math.sin(aHalf) * rPavMid
      )
    );
  }

  for (let i = 0; i < 16; i++) {
    const a = i * (step / 2);
    // Slight scalloping on girdle for realistic 16-faceted brilliance
    const radiusScale = i % 2 === 0 ? R : R * 0.992;
    girdleTop16.push(
      new THREE.Vector3(
        Math.cos(a) * radiusScale,
        yGirdleTop,
        Math.sin(a) * radiusScale
      )
    );
    girdleBot16.push(
      new THREE.Vector3(
        Math.cos(a) * radiusScale,
        yGirdleBot,
        Math.sin(a) * radiusScale
      )
    );
  }

  // Also add 16 intermediate points slightly recessed for upper/lower girdle facets
  const upperGirdleMid: THREE.Vector3[] = [];
  const lowerGirdleMid: THREE.Vector3[] = [];
  for (let i = 0; i < 8; i++) {
    const a = i * step + quarterStep * 2;
    upperGirdleMid.push(
      new THREE.Vector3(
        Math.cos(a) * R * 0.96,
        yGirdleTop + 0.03,
        Math.sin(a) * R * 0.96
      )
    );
    lowerGirdleMid.push(
      new THREE.Vector3(
        Math.cos(a) * R * 0.96,
        yGirdleBot - 0.03,
        Math.sin(a) * R * 0.96
      )
    );
  }

  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    const gIdx = i * 2;
    const gMid = (i * 2 + 1) % 16;
    const gNext = ((i + 1) * 2) % 16;

    // 1. Flat octagonal Table
    pushOutwardTriangle(positions, tableCenter, tableVerts[i], tableVerts[next]);

    // 2. Star Facets (8)
    pushOutwardTriangle(positions, tableVerts[i], tableVerts[next], starVerts[i]);

    // 3. Kite / Bezel Facets (8) split into two triangles along main axis
    const prevStar = starVerts[(i - 1 + segments) % segments];
    pushOutwardTriangle(positions, tableVerts[i], prevStar, girdleTop16[gIdx]);
    pushOutwardTriangle(positions, tableVerts[i], starVerts[i], girdleTop16[gIdx]);

    // 4. Upper Girdle Facets (16)
    pushOutwardTriangle(
      positions,
      prevStar,
      girdleTop16[gIdx],
      girdleTop16[(gIdx - 1 + 16) % 16]
    );
    pushOutwardTriangle(
      positions,
      starVerts[i],
      girdleTop16[gIdx],
      girdleTop16[gMid]
    );
    pushOutwardTriangle(
      positions,
      starVerts[i],
      girdleTop16[gMid],
      girdleTop16[gNext]
    );

    // 5. Girdle Band (16 quads -> 32 tris)
    pushOutwardTriangle(
      positions,
      girdleTop16[gIdx],
      girdleTop16[gMid],
      girdleBot16[gIdx]
    );
    pushOutwardTriangle(
      positions,
      girdleTop16[gMid],
      girdleBot16[gMid],
      girdleBot16[gIdx]
    );
    pushOutwardTriangle(
      positions,
      girdleTop16[gMid],
      girdleTop16[gNext],
      girdleBot16[gMid]
    );
    pushOutwardTriangle(
      positions,
      girdleTop16[gNext],
      girdleBot16[gNext],
      girdleBot16[gMid]
    );

    // 6. Lower Girdle Facets (16) & Pavilion Main Facets (8)
    const prevPav = pavMidVerts[(i - 1 + segments) % segments];
    pushOutwardTriangle(
      positions,
      girdleBot16[gIdx],
      girdleBot16[gMid],
      pavMidVerts[i]
    );
    pushOutwardTriangle(
      positions,
      girdleBot16[gMid],
      girdleBot16[gNext],
      pavMidVerts[i]
    );
    pushOutwardTriangle(
      positions,
      girdleBot16[gIdx],
      pavMidVerts[i],
      culetPoint
    );
    pushOutwardTriangle(
      positions,
      girdleBot16[gIdx],
      prevPav,
      culetPoint
    );
    pushOutwardTriangle(
      positions,
      pavMidVerts[i],
      girdleBot16[gNext],
      culetPoint
    );
  }

  return finalizeGeometry(positions);
}

/**
 * Architectural Emerald Step Cut (Octagonal rectangular step tiers).
 */
export function createEmeraldCutGeometry(): THREE.BufferGeometry {
  const positions: number[] = [];

  const makeOctagonRing = (w: number, d: number, bevel: number, y: number) => {
    const bw = w - bevel;
    const bd = d - bevel;
    return [
      new THREE.Vector3(bw, y, -d),
      new THREE.Vector3(w, y, -bd),
      new THREE.Vector3(w, y, bd),
      new THREE.Vector3(bw, y, d),
      new THREE.Vector3(-bw, y, d),
      new THREE.Vector3(-w, y, bd),
      new THREE.Vector3(-w, y, -bd),
      new THREE.Vector3(-bw, y, -d),
    ];
  };

  const rings = [
    makeOctagonRing(0.46, 0.66, 0.14, 0.34), // Table
    makeOctagonRing(0.62, 0.84, 0.18, 0.22), // Crown step 1
    makeOctagonRing(0.76, 1.0, 0.21, 0.1), // Crown step 2
    makeOctagonRing(0.84, 1.1, 0.22, 0.03), // Girdle top
    makeOctagonRing(0.84, 1.1, 0.22, -0.03), // Girdle bottom
    makeOctagonRing(0.62, 0.86, 0.18, -0.3), // Pavilion step 1
    makeOctagonRing(0.38, 0.58, 0.12, -0.58), // Pavilion step 2
    makeOctagonRing(0.14, 0.32, 0.05, -0.82), // Keel ring
  ];

  const tableCenter = new THREE.Vector3(0, 0.34, 0);
  const keelCenter = new THREE.Vector3(0, -0.88, 0);

  for (let i = 0; i < 8; i++) {
    const next = (i + 1) % 8;
    pushOutwardTriangle(positions, tableCenter, rings[0][i], rings[0][next]);
    pushOutwardTriangle(
      positions,
      keelCenter,
      rings[rings.length - 1][i],
      rings[rings.length - 1][next]
    );
  }

  for (let r = 0; r < rings.length - 1; r++) {
    const top = rings[r];
    const bot = rings[r + 1];
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      pushOutwardTriangle(positions, top[i], top[next], bot[i]);
      pushOutwardTriangle(positions, top[next], bot[next], bot[i]);
    }
  }

  return finalizeGeometry(positions);
}

/**
 * Princess Brilliant Cut (Square chamfered crown + deep chevron pavilion).
 */
export function createPrincessCutGeometry(): THREE.BufferGeometry {
  const positions: number[] = [];

  const makeSquareChamfer = (s: number, c: number, y: number) => [
    new THREE.Vector3(s - c, y, -s),
    new THREE.Vector3(s, y, -s + c),
    new THREE.Vector3(s, y, s - c),
    new THREE.Vector3(s - c, y, s),
    new THREE.Vector3(-s + c, y, s),
    new THREE.Vector3(-s, y, s - c),
    new THREE.Vector3(-s, y, -s + c),
    new THREE.Vector3(-s + c, y, -s),
  ];

  const table = makeSquareChamfer(0.58, 0.06, 0.32);
  const crownMid = makeSquareChamfer(0.78, 0.07, 0.16);
  const girdleTop = makeSquareChamfer(0.92, 0.08, 0.03);
  const girdleBot = makeSquareChamfer(0.92, 0.08, -0.03);
  const pavMid = makeSquareChamfer(0.48, 0.05, -0.45);

  const tableCenter = new THREE.Vector3(0, 0.32, 0);
  const culet = new THREE.Vector3(0, -0.92, 0);

  const rings = [table, crownMid, girdleTop, girdleBot, pavMid];
  for (let i = 0; i < 8; i++) {
    const next = (i + 1) % 8;
    pushOutwardTriangle(positions, tableCenter, table[i], table[next]);
    pushOutwardTriangle(positions, culet, pavMid[i], pavMid[next]);
  }

  for (let r = 0; r < rings.length - 1; r++) {
    const top = rings[r];
    const bot = rings[r + 1];
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      pushOutwardTriangle(positions, top[i], top[next], bot[i]);
      pushOutwardTriangle(positions, top[next], bot[next], bot[i]);
    }
  }

  return finalizeGeometry(positions);
}

/**
 * Natural Rough Octahedron Crystal for the "Before Cut" stage.
 */
export function createRoughOctahedronGeometry(): THREE.BufferGeometry {
  const geo = new THREE.OctahedronGeometry(1.12, 1);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  // Subtle organic crystal asymmetry while keeping sharp mineral planes
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const noise =
      1 +
      0.06 * Math.sin(v.x * 3.1 + v.y * 2.4) +
      0.04 * Math.cos(v.z * 4.2 - v.y * 1.7);
    v.multiplyScalar(noise);
    pos.setXYZ(i, v.x, v.y * 1.08, v.z);
  }
  const nonIndexed = geo.toNonIndexed();
  nonIndexed.computeVertexNormals();
  return nonIndexed;
}

/**
 * Shared builder for brilliant-style cuts defined by a 2D parametric profile (x(t), z(t)).
 */
function createParametricBrilliantGeometry(
  samplePoint: (t: number) => [number, number],
  segments = 16
): THREE.BufferGeometry {
  const positions: number[] = [];
  const yTable = 0.34;
  const yCrownMid = 0.19;
  const yGirdleTop = 0.025;
  const yGirdleBot = -0.025;
  const yPavMid = -0.44;
  const yCulet = -0.88;

  const makeRing = (scale: number, y: number) => {
    const ring: THREE.Vector3[] = [];
    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const [x, z] = samplePoint(t);
      ring.push(new THREE.Vector3(x * scale, y, z * scale));
    }
    return ring;
  };

  const table = makeRing(0.56, yTable);
  const crownMid = makeRing(0.8, yCrownMid);
  const girdleTop = makeRing(1.0, yGirdleTop);
  const girdleBot = makeRing(1.0, yGirdleBot);
  const pavMid = makeRing(0.52, yPavMid);

  const tableCenter = new THREE.Vector3(0, yTable, 0);
  const culet = new THREE.Vector3(0, yCulet, 0);

  const rings = [table, crownMid, girdleTop, girdleBot, pavMid];
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    pushOutwardTriangle(positions, tableCenter, table[i], table[next]);
    pushOutwardTriangle(positions, culet, pavMid[i], pavMid[next]);
  }

  for (let r = 0; r < rings.length - 1; r++) {
    const top = rings[r];
    const bot = rings[r + 1];
    for (let i = 0; i < segments; i++) {
      const next = (i + 1) % segments;
      pushOutwardTriangle(positions, top[i], top[next], bot[i]);
      pushOutwardTriangle(positions, top[next], bot[next], bot[i]);
    }
  }

  return finalizeGeometry(positions);
}

/**
 * Oval Brilliant Cut (Elongated 1.42 L/W ratio).
 */
export function createOvalCutGeometry(): THREE.BufferGeometry {
  return createParametricBrilliantGeometry(
    (t) => [Math.cos(t) * 0.84, Math.sin(t) * 1.18],
    16
  );
}

/**
 * Pear / Teardrop Brilliant Cut.
 */
export function createPearCutGeometry(): THREE.BufferGeometry {
  return createParametricBrilliantGeometry((t) => {
    const s = Math.sin(t);
    const c = Math.cos(t);
    // Narrower toward the tip (s > 0), fuller at the belly (s < 0)
    const widthFactor = 0.86 * (1 - 0.34 * s);
    return [c * widthFactor, s * 1.24 - 0.08];
  }, 18);
}

/**
 * Marquise Navette Cut (Pointed elliptical silhouette).
 */
export function createMarquiseCutGeometry(): THREE.BufferGeometry {
  return createParametricBrilliantGeometry((t) => {
    const c = Math.cos(t);
    const s = Math.sin(t);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 1.35) * 0.72;
    const z = s * 1.32;
    return [x, z];
  }, 18);
}

/**
 * Heart Brilliant Cut (Classic symmetrical heart curve).
 */
export function createHeartCutGeometry(): THREE.BufferGeometry {
  return createParametricBrilliantGeometry((t) => {
    const x = (16 * Math.pow(Math.sin(t), 3)) / 15.5;
    const z =
      -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      ) / 15.5;
    return [x, z - 0.1];
  }, 24);
}

/**
 * Cushion Brilliant Cut (Squircle pillowed silhouette).
 */
export function createCushionCutGeometry(): THREE.BufferGeometry {
  return createParametricBrilliantGeometry((t) => {
    const c = Math.cos(t);
    const s = Math.sin(t);
    // Superellipse n=2.8 for classic pillowed cushion corners
    const x = Math.sign(c) * Math.pow(Math.abs(c), 0.72) * 0.96;
    const z = Math.sign(s) * Math.pow(Math.abs(s), 0.72) * 1.04;
    return [x, z];
  }, 16);
}

