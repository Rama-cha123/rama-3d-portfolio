import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

function SatelliteMesh() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    group.current.rotation.y += dt * 0.45;
    group.current.rotation.x = Math.sin(Date.now() * 0.0007) * 0.18;
  });

  return (
    <group ref={group}>
      <mesh>
        <boxGeometry args={[0.9, 0.9, 1.1]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.92, 0.92, 1.12]} />
        <meshBasicMaterial color="#00D9FF" wireframe transparent opacity={0.45} />
      </mesh>

      <mesh position={[-1.65, 0, 0]}>
        <boxGeometry args={[1.9, 0.05, 0.75]} />
        <meshStandardMaterial color="#1e1b4b" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-1.65, 0, 0]}>
        <boxGeometry args={[1.92, 0.06, 0.77]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.55} />
      </mesh>

      <mesh position={[1.65, 0, 0]}>
        <boxGeometry args={[1.9, 0.05, 0.75]} />
        <meshStandardMaterial color="#1e1b4b" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[1.65, 0, 0]}>
        <boxGeometry args={[1.92, 0.06, 0.77]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.55} />
      </mesh>

      <mesh position={[0, 0.7, 0]} rotation={[0.25, 0, 0]}>
        <coneGeometry args={[0.35, 0.28, 16, 1, true]} />
        <meshBasicMaterial color="#00D9FF" wireframe />
      </mesh>

      <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 64]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function SmartSatCanvas() {
  return (
    <Canvas camera={{ position: [0, 0.8, 5.1], fov: 38 }} dpr={[1, 1.4]} gl={{ alpha: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 4]} intensity={1.4} color="#00D9FF" />
      <directionalLight position={[-4, -2, 2]} intensity={1} color="#8B5CF6" />
      <SatelliteMesh />
    </Canvas>
  );
}
