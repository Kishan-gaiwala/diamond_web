"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import {
  createEmeraldCutGeometry,
  createPrincessCutGeometry,
  createRoughOctahedronGeometry,
  createRoundBrilliantGeometry,
  DiamondCutType,
} from "@/lib/diamondGeometry";

export type CutStage = "rough" | "faceting" | "brilliant";

interface DiamondSceneProps {
  cutType: DiamondCutType;
  stage: CutStage;
}

function DiamondModel({ cutType, stage }: DiamondSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const laserRingRef = useRef<THREE.Mesh>(null);
  const orbitalRef1 = useRef<THREE.Mesh>(null);
  const orbitalRef2 = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const introProgressRef = useRef<number>(0);

  const cutGeometry = useMemo(() => {
    if (cutType === "emerald") return createEmeraldCutGeometry();
    if (cutType === "princess") return createPrincessCutGeometry();
    return createRoundBrilliantGeometry();
  }, [cutType]);

  const roughGeometry = useMemo(() => createRoughOctahedronGeometry(), []);
  const activeGeometry = stage === "rough" ? roughGeometry : cutGeometry;

  const edgesGeo = useMemo(
    () => new THREE.EdgesGeometry(activeGeometry, 10),
    [activeGeometry]
  );

  useFrame((state, rawDelta) => {
    // Clamp delta so initial WebGL shader compilation never causes a frame jump
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    introProgressRef.current = Math.min(1, introProgressRef.current + delta * 0.75);
    const easeOut = 1 - Math.pow(1 - introProgressRef.current, 3);

    if (groupRef.current) {
      const targetScale = isRough ? 1.05 : 1.22;
      const animatedScale = THREE.MathUtils.lerp(0.85, targetScale, easeOut);
      groupRef.current.scale.setScalar(animatedScale);

      // Gentle entrance spin that settles smoothly into steady showcase rotation
      const extraSpin = (1 - easeOut) * delta * 1.4;
      groupRef.current.rotation.y += delta * 0.3 + extraSpin;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.26 + state.pointer.y * 0.14,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.08,
        0.05
      );
    }

    if (laserRingRef.current) {
      const sweepY = Math.sin(t * 1.8) * 0.85;
      laserRingRef.current.position.y = sweepY;
      const scalePulse = 1.12 - Math.abs(sweepY) * 0.35;
      laserRingRef.current.scale.set(scalePulse, scalePulse, 1);
    }

    if (orbitalRef1.current) {
      orbitalRef1.current.rotation.z += delta * 0.18;
      orbitalRef1.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.08;
    }

    if (orbitalRef2.current) {
      orbitalRef2.current.rotation.z -= delta * 0.12;
      orbitalRef2.current.rotation.y = Math.cos(t * 0.35) * 0.15;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.45;
      const pulse = 0.36 + Math.sin(t * 2.2) * 0.03;
      innerCoreRef.current.scale.setScalar(pulse);
    }
  });

  const isRough = stage === "rough";
  const isFaceting = stage === "faceting";
  const isBrilliant = stage === "brilliant";

  return (
    <>
      <Float
        speed={1.5}
        rotationIntensity={0.14}
        floatIntensity={0.35}
        floatingRange={[-0.06, 0.06]}
      >
        <group ref={groupRef} scale={isRough ? 1.05 : 1.22}>
          {/* Classic MeshTransmissionMaterial with High-Resolution Smooth Sampling (Zero Grain) */}
          <mesh geometry={activeGeometry} castShadow receiveShadow>
            <MeshTransmissionMaterial
              backside
              backsideThickness={0.85}
              thickness={isRough ? 1.2 : 1.75}
              ior={2.417}
              chromaticAberration={isBrilliant ? 0.14 : isFaceting ? 0.08 : 0.04}
              anisotropy={0}
              distortion={0}
              distortionScale={0}
              temporalDistortion={0}
              roughness={isRough ? 0.12 : isFaceting ? 0.04 : 0.0}
              metalness={0.0}
              transmission={isRough ? 0.92 : 0.99}
              reflectivity={1}
              clearcoat={1}
              clearcoatRoughness={0}
              iridescence={isBrilliant ? 0.5 : isFaceting ? 0.22 : 0.08}
              iridescenceIOR={1.85}
              attenuationDistance={isRough ? 2.2 : 3.4}
              attenuationColor={
                isRough ? "#cde4f7" : isFaceting ? "#f7e8c4" : "#ffffff"
              }
              color={isRough ? "#e6f2ff" : isFaceting ? "#faf0d7" : "#ffffff"}
              samples={20}
              resolution={1024}
            />
          </mesh>

          {/* Facet Edge Highlights */}
          <lineSegments geometry={edgesGeo} scale={1.003}>
            <lineBasicMaterial
              color={isFaceting ? "#f0d483" : isRough ? "#a5c8e8" : "#ffffff"}
              transparent
              opacity={isFaceting ? 0.85 : isRough ? 0.32 : 0.18}
            />
          </lineSegments>

          {/* Inner Caustic Core */}
          <mesh ref={innerCoreRef} geometry={cutGeometry}>
            <meshBasicMaterial
              color={isFaceting ? "#d4af37" : "#e0f2fe"}
              wireframe
              transparent
              opacity={isBrilliant ? 0.16 : isFaceting ? 0.26 : 0.1}
            />
          </mesh>

          {/* Precision Laser Cut Scanner Ring (visible during Faceting stage) */}
          {isFaceting && (
            <mesh ref={laserRingRef} rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.96, 1.0, 64]} />
              <meshBasicMaterial
                color="#f5d77f"
                side={THREE.DoubleSide}
                transparent
                opacity={0.92}
              />
            </mesh>
          )}
        </group>
      </Float>

      {/* Architectural Gold Precision Rings */}
      <mesh ref={orbitalRef1} rotation={[Math.PI / 2.4, 0, 0]} scale={2.2}>
        <torusGeometry args={[1, 0.0025, 16, 120]} />
        <meshBasicMaterial
          color="#d4af37"
          transparent
          opacity={isBrilliant ? 0.3 : 0.45}
        />
      </mesh>
      <mesh ref={orbitalRef2} rotation={[-Math.PI / 3.2, 0.4, 0]} scale={2.55}>
        <torusGeometry args={[1, 0.0018, 16, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
      </mesh>
    </>
  );
}

export default function DiamondHeroCanvas({
  cutType,
  stage,
}: DiamondSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 6.2], fov: 36 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.35,
          alpha: true,
        }}
      >
        <ambientLight intensity={0.3} />
        <spotLight
          position={[5, 8, 5]}
          angle={0.35}
          penumbra={1}
          intensity={3.6}
          color="#ffffff"
        />
        <spotLight
          position={[-6, -4, 4]}
          angle={0.45}
          penumbra={1}
          intensity={2.0}
          color="#d4af37"
        />
        <pointLight position={[0, 4, -4]} intensity={2.6} color="#cce7ff" />

        {/* High-Contrast Studio Lighting Environment for Crisp Facet Reflections */}
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={6}
              color="#ffffff"
              scale={[10, 1.8, 1]}
              position={[0, 5, -3]}
            />
            <Lightformer
              form="rect"
              intensity={4.2}
              color="#f5e1a4"
              scale={[6, 1.0, 1]}
              position={[5, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={4.0}
              color="#d4eaff"
              scale={[6, 1.2, 1]}
              position={[-5, 2, 1]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={2.8}
              color="#ffffff"
              scale={5}
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        <DiamondModel cutType={cutType} stage={stage} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          dampingFactor={0.05}
          rotateSpeed={0.65}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(Math.PI * 3) / 4}
        />
      </Canvas>
    </div>
  );
}
