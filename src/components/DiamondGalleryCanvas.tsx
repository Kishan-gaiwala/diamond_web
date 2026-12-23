"use client";

import React, { useMemo, useRef } from "react";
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
  createCushionCutGeometry,
  createEmeraldCutGeometry,
  createHeartCutGeometry,
  createMarquiseCutGeometry,
  createOvalCutGeometry,
  createPearCutGeometry,
  createPrincessCutGeometry,
  createRoundBrilliantGeometry,
  DiamondCutType,
} from "@/lib/diamondGeometry";

export type DiamondColorId = "white" | "canary" | "rose" | "ocean";
export type GalleryAnimMode = "orbit" | "laser" | "dispersion";

const COLOR_MAP: Record<
  DiamondColorId,
  { color: string; attenuation: string; edge: string }
> = {
  white: { color: "#ffffff", attenuation: "#ffffff", edge: "#ffffff" },
  canary: { color: "#fff4c2", attenuation: "#f7d046", edge: "#f5d77f" },
  rose: { color: "#ffe4ec", attenuation: "#f48fb1", edge: "#f8bbd0" },
  ocean: { color: "#e0f2fe", attenuation: "#60a5fa", edge: "#93c5fd" },
};

interface GallerySceneProps {
  cutType: DiamondCutType;
  colorId: DiamondColorId;
  animMode: GalleryAnimMode;
}

function GalleryDiamondModel({
  cutType,
  colorId,
  animMode,
}: GallerySceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const laserRingRef = useRef<THREE.Mesh>(null);
  const orbitalRef1 = useRef<THREE.Mesh>(null);
  const orbitalRef2 = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    switch (cutType) {
      case "emerald":
        return createEmeraldCutGeometry();
      case "princess":
        return createPrincessCutGeometry();
      case "oval":
        return createOvalCutGeometry();
      case "pear":
        return createPearCutGeometry();
      case "marquise":
        return createMarquiseCutGeometry();
      case "heart":
        return createHeartCutGeometry();
      case "cushion":
        return createCushionCutGeometry();
      case "round":
      default:
        return createRoundBrilliantGeometry();
    }
  }, [cutType]);

  const edgesGeo = useMemo(
    () => new THREE.EdgesGeometry(geometry, 10),
    [geometry]
  );

  const palette = COLOR_MAP[colorId];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      if (animMode === "dispersion") {
        // Dramatic rocking tilt to flash spectral fire across crown facets
        groupRef.current.rotation.y += delta * 0.55;
        groupRef.current.rotation.x = 0.45 + Math.sin(t * 1.4) * 0.35;
        groupRef.current.rotation.z = Math.cos(t * 1.1) * 0.25;
      } else if (animMode === "laser") {
        groupRef.current.rotation.y += delta * 0.25;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0.32,
          0.06
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          0,
          0.06
        );
      } else {
        groupRef.current.rotation.y += delta * 0.32;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0.28 + state.pointer.y * 0.14,
          0.05
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -state.pointer.x * 0.08,
          0.05
        );
      }
    }

    if (laserRingRef.current) {
      const sweepY = Math.sin(t * 2.1) * 0.9;
      laserRingRef.current.position.y = sweepY;
      const scalePulse = 1.15 - Math.abs(sweepY) * 0.32;
      laserRingRef.current.scale.set(scalePulse, scalePulse, 1);
    }

    if (orbitalRef1.current) {
      orbitalRef1.current.rotation.z += delta * 0.2;
      orbitalRef1.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.08;
    }

    if (orbitalRef2.current) {
      orbitalRef2.current.rotation.z -= delta * 0.14;
      orbitalRef2.current.rotation.y = Math.cos(t * 0.35) * 0.15;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.45;
      const pulse = 0.36 + Math.sin(t * 2.2) * 0.03;
      innerCoreRef.current.scale.setScalar(pulse);
    }
  });

  const isLaser = animMode === "laser";
  const isDispersion = animMode === "dispersion";

  return (
    <>
      <Float
        speed={1.6}
        rotationIntensity={0.14}
        floatIntensity={0.35}
        floatingRange={[-0.06, 0.06]}
      >
        <group ref={groupRef} scale={1.25}>
          <mesh geometry={geometry} castShadow receiveShadow>
            <MeshTransmissionMaterial
              backside
              backsideThickness={0.85}
              thickness={1.8}
              ior={2.417}
              chromaticAberration={isDispersion ? 0.22 : 0.14}
              anisotropy={0}
              distortion={0}
              distortionScale={0}
              temporalDistortion={0}
              roughness={0}
              metalness={0}
              transmission={0.99}
              reflectivity={1}
              clearcoat={1}
              clearcoatRoughness={0}
              iridescence={isDispersion ? 0.72 : 0.48}
              iridescenceIOR={1.85}
              attenuationDistance={colorId === "white" ? 3.4 : 2.1}
              attenuationColor={palette.attenuation}
              color={palette.color}
              samples={20}
              resolution={1024}
            />
          </mesh>

          <lineSegments geometry={edgesGeo} scale={1.003}>
            <lineBasicMaterial
              color={isLaser ? "#f5d77f" : palette.edge}
              transparent
              opacity={isLaser ? 0.85 : 0.2}
            />
          </lineSegments>

          <mesh ref={innerCoreRef} geometry={geometry}>
            <meshBasicMaterial
              color={isLaser ? "#d4af37" : palette.edge}
              wireframe
              transparent
              opacity={isLaser ? 0.25 : 0.14}
            />
          </mesh>

          {isLaser && (
            <mesh ref={laserRingRef} rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.98, 1.03, 64]} />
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

      <mesh ref={orbitalRef1} rotation={[Math.PI / 2.4, 0, 0]} scale={2.25}>
        <torusGeometry args={[1, 0.0025, 16, 120]} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.32} />
      </mesh>
      <mesh ref={orbitalRef2} rotation={[-Math.PI / 3.2, 0.4, 0]} scale={2.6}>
        <torusGeometry args={[1, 0.0018, 16, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
      </mesh>
    </>
  );
}

export default function DiamondGalleryCanvas(props: GallerySceneProps) {
  return (
    <div className="relative h-full w-full select-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.45, 6.2], fov: 36 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.35,
          alpha: true,
        }}
      >
        <ambientLight intensity={0.32} />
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
        <pointLight position={[0, 4, -4]} intensity={2.6} color="#cce7ff" />

        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={6.2}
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
              intensity={2.8}
              color="#ffffff"
              scale={5}
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        <GalleryDiamondModel {...props} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          dampingFactor={0.05}
          rotateSpeed={0.7}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={(Math.PI * 4) / 5}
        />
      </Canvas>
    </div>
  );
}
