import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function SilkRoseGoldSculpture({ scrollProgress }) {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x * 0.35;
    const my = state.pointer.y * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.18 + mx + scrollProgress.current * Math.PI,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.5,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.7} rotationIntensity={0.35} floatIntensity={0.65}>
        {/* Inner Liquid Rose-Gold Core */}
        <mesh>
          <sphereGeometry args={[1.05, 64, 64]} />
          <MeshDistortMaterial
            color="#E2B49A"
            roughness={0.14}
            metalness={0.85}
            distort={0.35}
            speed={2}
          />
        </mesh>

        {/* Outer Silk Glass Halo */}
        <mesh>
          <sphereGeometry args={[1.45, 64, 64]} />
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={0.9}
            chromaticAberration={0.05}
            distortion={0.12}
            ior={1.4}
            color="#F6EFEA"
            roughness={0.08}
          />
        </mesh>

        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.95, 0.016, 24, 128]} />
          <meshStandardMaterial color="#E2B49A" metalness={0.95} roughness={0.15} />
        </mesh>
      </Float>

      <Sparkles count={48} scale={6} size={2.2} speed={0.3} color="#E2B49A" opacity={0.55} />
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.8], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#FFF1E6" />
      <pointLight position={[-4, -3, 4]} intensity={1.8} color="#E2B49A" />
      <Environment preset="sunset" />
      <SilkRoseGoldSculpture scrollProgress={scrollProgress} />
    </Canvas>
  );
}
