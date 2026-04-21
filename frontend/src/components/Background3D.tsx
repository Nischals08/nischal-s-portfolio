"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.5} position={[0, 0, -2]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <MeshDistortMaterial
        color="#7B2FFF"
        distort={0.5}
        speed={2}
        roughness={0.2}
        wireframe
      />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-darkBg" style={{ pointerEvents: 'none', zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 5] }} style={{ width: '100%', height: '100%' }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 5, 2]} intensity={2} color="#00f5ff" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1.5} />
        <AnimatedSphere />
      </Canvas>
    </div>
  );
}
