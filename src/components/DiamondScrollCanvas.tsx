"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import {
  createRoughOctahedronGeometry,
  createRoundBrilliantGeometry,
} from "@/lib/diamondGeometry";

interface DiamondScrollCanvasProps {
  progressRef: React.MutableRefObject<number>;
}

const SHARD_DIRECTIONS = [
  new THREE.Vector3(1.1, 0.7, 0.6),
  new THREE.Vector3(-1.1, 0.6, -0.5),
  new THREE.Vector3(0.6, -0.9, -0.9),
  new THREE.Vector3(-0.7, -0.8, 0.9),
  new THREE.Vector3(0.2, 1.2, -0.7),
  new THREE.Vector3(-0.3, -1.1, -0.4),
];

function ScrollDiamondScene({ progressRef }: DiamondScrollCanvasProps) {
  const masterGroupRef = useRef<THREE.Group>(null);
  const roughGroupRef = useRef<THREE.Group>(null);
  const cutGroupRef = useRef<THREE.Group>(null);
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);
  const shardMatRefs = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);

  // Laser Mapping, Cutting & Optical Polish Sweep
  const laserRingRef = useRef<THREE.Mesh>(null);
  const laserBeamGroupRef = useRef<THREE.Group>(null);
  const laserHotspotRef = useRef<THREE.Mesh>(null);
  const polishRingRef = useRef<THREE.Mesh>(null);
  const orbitalRingRef = useRef<THREE.Mesh>(null);

  // Materials
  const cutEdgesMatRef = useRef<THREE.LineBasicMaterial>(null);
  const roughEdgesMatRef = useRef<THREE.LineBasicMaterial>(null);
  const roughMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const frostedOverlayMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const roughGeo = useMemo(() => createRoughOctahedronGeometry(), []);
  const cutGeo = useMemo(() => createRoundBrilliantGeometry(), []);
  const shardGeo = useMemo(() => new THREE.OctahedronGeometry(0.3, 0), []);

  const roughEdges = useMemo(
    () => new THREE.EdgesGeometry(roughGeo, 10),
    [roughGeo]
  );
  const cutEdges = useMemo(
    () => new THREE.EdgesGeometry(cutGeo, 10),
    [cutGeo]
  );

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const t = state.clock.elapsedTime;

    // 1. Master Diamond Group: Smooth continuous rotation & showcase scale
    if (masterGroupRef.current) {
      masterGroupRef.current.rotation.y = t * 0.28 + p * Math.PI * 3.0;
      masterGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        0.22,
        0.32,
        Math.sin(p * Math.PI)
      );
      const finalScale = THREE.MathUtils.lerp(
        1.16,
        1.42,
        THREE.MathUtils.smoothstep(p, 0.72, 0.98)
      );
      masterGroupRef.current.scale.setScalar(finalScale);
    }

    // 2. Rough Shell (0.0 -> 0.44): Fades as laser cuts it away
    if (roughGroupRef.current && roughMatRef.current && roughEdgesMatRef.current) {
      const roughVis = 1 - THREE.MathUtils.smoothstep(p, 0.24, 0.46);
      roughGroupRef.current.visible = roughVis > 0.01;
      roughMatRef.current.opacity = roughVis * 0.72;
      roughEdgesMatRef.current.opacity = roughVis * 0.55;
    }

    // 3. Cleaved Rough Shards flying off during Laser Cutting (0.24 -> 0.54)
    const cutProgress = THREE.MathUtils.smoothstep(p, 0.24, 0.52);
    const shardFade =
      THREE.MathUtils.smoothstep(p, 0.22, 0.3) *
      (1 - THREE.MathUtils.smoothstep(p, 0.44, 0.56));

    shardRefs.current.forEach((shard, idx) => {
      const mat = shardMatRefs.current[idx];
      if (!shard || !mat) return;
      shard.visible = shardFade > 0.01;
      const dir = SHARD_DIRECTIONS[idx];
      const dist = cutProgress * 2.1;
      shard.position.set(dir.x * dist, dir.y * dist, dir.z * dist);
      shard.rotation.x = t * 1.4 + idx;
      shard.rotation.y = t * 1.1 - idx;
      mat.opacity = shardFade * 0.85;
    });

    // 4. Cut Brilliant Core (grows in smoothly as rough is sliced away)
    if (cutGroupRef.current) {
      const cutGrow = THREE.MathUtils.smoothstep(p, 0.16, 0.38);
      cutGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.6, 1.0, cutGrow));
      cutGroupRef.current.visible = p > 0.14;
    }

    // 5. Frosted Unpolished Facet Coat (0.30 -> 0.80, smoothly polished away)
    if (frostedOverlayMatRef.current) {
      const frostedIn = THREE.MathUtils.smoothstep(p, 0.26, 0.38);
      const polishedOff = 1 - THREE.MathUtils.smoothstep(p, 0.52, 0.8);
      const frostedAmount = frostedIn * polishedOff;
      frostedOverlayMatRef.current.opacity = frostedAmount * 0.38;
    }

    // 6. Gold Laser Facet Edges
    if (cutEdgesMatRef.current) {
      const laserPeak =
        THREE.MathUtils.smoothstep(p, 0.22, 0.38) *
        (1 - THREE.MathUtils.smoothstep(p, 0.7, 0.9) * 0.75);
      cutEdgesMatRef.current.opacity = 0.15 + laserPeak * 0.75;
    }

    // 7. Sarine Laser Scan Ring (Phase 1: 0.0 -> 0.30)
    if (laserRingRef.current) {
      const scanActive = 1 - THREE.MathUtils.smoothstep(p, 0.22, 0.34);
      laserRingRef.current.visible = scanActive > 0.02;
      const sweepY = Math.sin(t * 2.4) * 0.9;
      laserRingRef.current.position.y = sweepY;
      const ringScale = 1.25 - Math.abs(sweepY) * 0.3;
      laserRingRef.current.scale.set(ringScale, ringScale, 1);
    }

    // 8. Active Laser Cutting Beam (Phase 2: 0.22 -> 0.52)
    if (laserBeamGroupRef.current && laserHotspotRef.current) {
      const beamIn = THREE.MathUtils.smoothstep(p, 0.2, 0.28);
      const beamOut = 1 - THREE.MathUtils.smoothstep(p, 0.46, 0.54);
      const beamActive = beamIn * beamOut;
      laserBeamGroupRef.current.visible = beamActive > 0.02;
      laserBeamGroupRef.current.rotation.y = t * 2.8;
      laserBeamGroupRef.current.rotation.z = Math.sin(t * 3.5) * 0.35;
      const pulse = 0.8 + Math.sin(t * 18) * 0.25;
      laserHotspotRef.current.scale.setScalar(pulse * beamActive);
    }

    // 9. Clean Golden Optical Polish Sweep (Phase 3: 0.50 -> 0.82)
    if (polishRingRef.current) {
      const polishIn = THREE.MathUtils.smoothstep(p, 0.48, 0.56);
      const polishOut = 1 - THREE.MathUtils.smoothstep(p, 0.76, 0.84);
      const polishActive = polishIn * polishOut;
      polishRingRef.current.visible = polishActive > 0.02;
      const sweep = THREE.MathUtils.lerp(-0.9, 0.42, (p - 0.5) / 0.32);
      polishRingRef.current.position.y = THREE.MathUtils.clamp(sweep, -0.9, 0.42);
      const rScale = 1.18 - Math.abs(polishRingRef.current.position.y) * 0.32;
      polishRingRef.current.scale.set(rScale, rScale, 1);
    }

    if (orbitalRingRef.current) {
      orbitalRingRef.current.rotation.z += delta * 0.18;
      orbitalRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.08;
    }
  });

  return (
    <>
      <group ref={masterGroupRef}>
        {/* Phase 1: Rough Octahedron Crystal Shell */}
        <group ref={roughGroupRef}>
          <mesh geometry={roughGeo}>
            <meshPhysicalMaterial
              ref={roughMatRef}
              color="#dceeff"
              roughness={0.22}
              metalness={0.02}
              transmission={0.85}
              thickness={1.1}
              ior={2.417}
              dispersion={0.4}
              envMapIntensity={2.4}
              transparent
              opacity={0.72}
              flatShading
            />
          </mesh>
          <lineSegments geometry={roughEdges} scale={1.003}>
            <lineBasicMaterial
              ref={roughEdgesMatRef}
              color="#7dd3fc"
              transparent
              opacity={0.55}
            />
          </lineSegments>
        </group>

        {/* Phase 2: Cleaved Rough Shards flying away during Laser Cut */}
        {SHARD_DIRECTIONS.map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              shardRefs.current[idx] = el;
            }}
            geometry={shardGeo}
            visible={false}
          >
            <meshPhysicalMaterial
              ref={(el) => {
                shardMatRefs.current[idx] = el;
              }}
              color="#d8ecff"
              roughness={0.25}
              transmission={0.78}
              ior={2.417}
              transparent
              opacity={0.85}
              flatShading
            />
          </mesh>
        ))}

        {/* Phase 2-4: Smooth, High-Resolution 57-Facet Ideal Round Brilliant */}
        <group ref={cutGroupRef}>
          <mesh geometry={cutGeo}>
            <MeshTransmissionMaterial
              backside
              backsideThickness={0.9}
              thickness={1.85}
              ior={2.417}
              chromaticAberration={0.14}
              anisotropy={0}
              distortion={0}
              distortionScale={0}
              temporalDistortion={0}
              roughness={0.0}
              transmission={0.99}
              reflectivity={1}
              clearcoat={1}
              clearcoatRoughness={0}
              iridescence={0.5}
              iridescenceIOR={1.85}
              attenuationDistance={3.4}
              attenuationColor="#ffffff"
              color="#ffffff"
              samples={20}
              resolution={1024}
            />
          </mesh>

          {/* Frosted Unpolished Facet Coat (smoothly clears during Phase 3) */}
          <mesh geometry={cutGeo} scale={1.001}>
            <meshStandardMaterial
              ref={frostedOverlayMatRef}
              color="#e2e8f0"
              roughness={0.75}
              metalness={0.08}
              transparent
              opacity={0}
              flatShading
            />
          </mesh>

          <lineSegments geometry={cutEdges} scale={1.003}>
            <lineBasicMaterial
              ref={cutEdgesMatRef}
              color="#f5d77f"
              transparent
              opacity={0.82}
            />
          </lineSegments>
        </group>

        {/* Phase 1: Sarine Laser Scan Ring */}
        <mesh ref={laserRingRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.96, 1.01, 64]} />
          <meshBasicMaterial
            color="#38bdf8"
            side={THREE.DoubleSide}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Phase 2: Active Laser Cutting Beam + Focal Point */}
        <group ref={laserBeamGroupRef} visible={false}>
          <mesh position={[1.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.012, 0.025, 2.2, 16]} />
            <meshBasicMaterial color="#fde047" transparent opacity={0.95} />
          </mesh>
          <mesh ref={laserHotspotRef} position={[0.85, 0, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Phase 3: Clean Golden Optical Polish Sweep Ring */}
        <mesh
          ref={polishRingRef}
          rotation={[Math.PI / 2, 0, 0]}
          visible={false}
        >
          <ringGeometry args={[0.95, 1.02, 64]} />
          <meshBasicMaterial
            color="#f5d77f"
            side={THREE.DoubleSide}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>

      {/* Architectural Gold Precision Ring */}
      <mesh ref={orbitalRingRef} rotation={[Math.PI / 2.4, 0, 0]} scale={2.3}>
        <torusGeometry args={[1, 0.0025, 16, 120]} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.32} />
      </mesh>
    </>
  );
}

export default function DiamondScrollCanvas({
  progressRef,
}: DiamondScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full select-none">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={[1, 2]}
        camera={{ position: [0, 0.45, 6.4], fov: 36 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.3,
          alpha: true,
        }}
      >
        <ambientLight intensity={0.35} />
        <spotLight
          position={[5, 8, 5]}
          angle={0.35}
          penumbra={1}
          intensity={3.8}
          color="#ffffff"
        />
        <spotLight
          position={[-6, -4, 4]}
          angle={0.45}
          penumbra={1}
          intensity={2.2}
          color="#d4af37"
        />
        <pointLight position={[0, 4, -4]} intensity={2.8} color="#cce7ff" />

        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={6.5}
              color="#ffffff"
              scale={[10, 1.8, 1]}
              position={[0, 5, -3]}
            />
            <Lightformer
              form="rect"
              intensity={4.5}
              color="#f5e1a4"
              scale={[6, 1.0, 1]}
              position={[5, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={4.2}
              color="#d4eaff"
              scale={[6, 1.2, 1]}
              position={[-5, 2, 1]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={3.0}
              color="#ffffff"
              scale={5}
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        <ScrollDiamondScene progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
