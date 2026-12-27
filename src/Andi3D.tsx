
import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const Andi3D: React.FC = () => {
  const bodyRef = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Mesh>(null);
  const rightArm = useRef<THREE.Mesh>(null);
  const leftLeg = useRef<THREE.Mesh>(null);
  const rightLeg = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (bodyRef.current) {
      bodyRef.current.position.y = -1 + Math.abs(Math.sin(t * 5)) * 0.08;
    }

    if (leftArm.current) leftArm.current.rotation.x = Math.sin(t * 5) * 0.6;
    if (rightArm.current) rightArm.current.rotation.x = -Math.sin(t * 5) * 0.6;
    if (leftLeg.current) leftLeg.current.rotation.x = -Math.sin(t * 5) * 0.5;
    if (rightLeg.current) rightLeg.current.rotation.x = Math.sin(t * 5) * 0.5;
  });

  return (
    <group ref={bodyRef} position={[0, -1, 0]}>
      {/* Kepala */}
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshStandardMaterial color="#d99b70" />
      </mesh>

      {/* Helm */}
      <mesh position={[0, 1.91, 0]}>
        <sphereGeometry args={[0.37, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ffd21f" />
      </mesh>
      <mesh position={[0, 1.88, 0]}>
        <cylinderGeometry args={[0.43, 0.43, 0.07, 16]} />
        <meshStandardMaterial color="#e6ad00" />
      </mesh>

      {/* Badan */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.65, 0.85, 0.38]} />
        <meshStandardMaterial color="#1769aa" />
      </mesh>

      {/* Lengan bergerak */}
      <mesh ref={leftArm} position={[-0.43, 0.95, 0]}>
        <boxGeometry args={[0.18, 0.65, 0.2]} />
        <meshStandardMaterial color="#1769aa" />
      </mesh>
      <mesh ref={rightArm} position={[0.43, 0.95, 0]}>
        <boxGeometry args={[0.18, 0.65, 0.2]} />
        <meshStandardMaterial color="#1769aa" />
      </mesh>

      {/* Kaki bergerak */}
      <mesh ref={leftLeg} position={[-0.18, 0.25, 0]}>
        <boxGeometry args={[0.22, 0.55, 0.28]} />
        <meshStandardMaterial color="#26384a" />
      </mesh>
      <mesh ref={rightLeg} position={[0.18, 0.25, 0]}>
        <boxGeometry args={[0.22, 0.55, 0.28]} />
        <meshStandardMaterial color="#26384a" />
      </mesh>

      {/* Mata */}
      <mesh position={[-0.11, 1.59, 0.28]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0.11, 1.59, 0.28]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </group>
  );
};
