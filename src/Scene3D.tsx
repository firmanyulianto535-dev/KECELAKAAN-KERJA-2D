
import React from "react";
import { Canvas } from "@react-three/fiber";
import { Andi3D } from "./Andi3D";

const Factory: React.FC = () => {
  return (
    <>
      {/* Lantai pabrik */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#424b55" />
      </mesh>

      {/* Dinding belakang */}
      <mesh position={[0, 1.4, -3]}>
        <boxGeometry args={[12, 5, 0.2]} />
        <meshStandardMaterial color="#687786" />
      </mesh>

      {/* Mesin pabrik */}
      <mesh position={[-2, -0.2, -1]}>
        <boxGeometry args={[1.3, 1.7, 1]} />
        <meshStandardMaterial color="#263746" />
      </mesh>

      {/* Lampu peringatan */}
      <mesh position={[-2, 0.8, -1]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial
          color="#ff2020"
          emissive="#ff0000"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Garis keselamatan lantai */}
      <mesh position={[0, -1.035, 0.5]}>
        <boxGeometry args={[5, 0.015, 0.08]} />
        <meshStandardMaterial color="#f5d328" />
      </mesh>

      <Andi3D />
    </>
  );
};

export const Scene3D: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 7], fov: 45 }}
      dpr={1}
      gl={{ antialias: false }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 5]} intensity={2} />
      <Factory />
    </Canvas>
  );
};
