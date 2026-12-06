import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export interface SkillNodePoint {
  label: string;
  groupId: string;
  groupName: string;
  color: string;
  position: [number, number, number];
}

function ConstellationScene({
  nodes,
  selectedGroup,
}: {
  nodes: SkillNodePoint[];
  selectedGroup: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const linePositions = useMemo(() => {
    const coords: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]!;
      const b = nodes[(i + 1) % nodes.length]!;
      const c = nodes[(i + 5) % nodes.length]!;
      coords.push(...a.position, ...b.position, ...a.position, ...c.position);
    }
    return new Float32Array(coords);
  }, [nodes]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    groupRef.current.rotation.y += dt * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.25,
      1 - Math.exp(-3 * dt),
    );
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#94A3B8" transparent opacity={0.18} />
      </lineSegments>
      {nodes.map((node) => {
        const highlighted = selectedGroup === "all" || node.groupId === selectedGroup;
        return (
          <mesh key={`${node.groupId}-${node.label}`} position={node.position}>
            <sphereGeometry args={[highlighted ? 0.085 : 0.05, 12, 12]} />
            <meshBasicMaterial color={node.color} transparent opacity={highlighted ? 0.95 : 0.25} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function SkillsConstellationCanvas({
  nodes,
  selectedGroup,
}: {
  nodes: SkillNodePoint[];
  selectedGroup: string;
}) {
  return (
    <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.4]} gl={{ alpha: true }}>
      <ConstellationScene nodes={nodes} selectedGroup={selectedGroup} />
    </Canvas>
  );
}
