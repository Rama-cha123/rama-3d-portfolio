import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight 3D Hero Data Sphere.
 * Smoothly morphs glowing particles across 3 analytical states:
 *   0: Data Visualization Sphere (latitude/longitude analytical globe)
 *   1: Interconnected Network (clustered graph hubs)
 *   2: Abstract Neural Structure (layered neural lattice)
 * Pauses automatically when off-screen or tab is hidden.
 */

export type SphereMode = 0 | 1 | 2;

interface HeroSceneProps {
  active: boolean;
  lite: boolean;
  reducedMotion: boolean;
  mode: SphereMode;
}

const CYAN = new THREE.Color("#00D9FF");
const VIOLET = new THREE.Color("#8B5CF6");
const SLATE = new THREE.Color("#94A3B8");

function buildMorphTargets(count: number) {
  const dataSphere = new Float32Array(count * 3);
  const network = new Float32Array(count * 3);
  const neural = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const hubs: [number, number, number][] = [
    [0, 0, 0],
    [1.35, 0.75, 0.5],
    [-1.3, 0.65, -0.45],
    [0.9, -1.1, -0.6],
    [-1.05, -0.95, 0.75],
    [0.2, 1.4, -0.5],
    [-0.1, -1.35, -0.3],
  ];

  for (let i = 0; i < count; i++) {
    const t = i / count;
    // 1. Fibonacci data sphere
    const y = 1 - 2 * t;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const r = 1.95 + (i % 7 === 0 ? 0.16 : 0);
    dataSphere[i * 3] = Math.cos(theta) * radiusAtY * r;
    dataSphere[i * 3 + 1] = y * r;
    dataSphere[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;

    // 2. Interconnected network clusters
    const hub = hubs[i % hubs.length]!;
    const spread = (i % 13) * 0.045 + 0.12;
    const angA = i * 1.7;
    const angB = i * 0.9;
    network[i * 3] = hub[0] + Math.cos(angA) * Math.sin(angB) * spread;
    network[i * 3 + 1] = hub[1] + Math.cos(angB) * spread;
    network[i * 3 + 2] = hub[2] + Math.sin(angA) * Math.sin(angB) * spread;

    // 3. Abstract neural layered manifold
    const layer = i % 5; // 5 layers from -1.8 to +1.8
    const lx = (layer - 2) * 0.85;
    const ringIdx = Math.floor(i / 5);
    const layerCount = Math.ceil(count / 5);
    const u = ringIdx / layerCount;
    const ringR =
      0.55 + (layer === 2 ? 1.15 : layer === 1 || layer === 3 ? 0.95 : 0.65) * Math.sqrt(u);
    const phi = ringIdx * goldenAngle * 2.1;
    neural[i * 3] = lx;
    neural[i * 3 + 1] = Math.cos(phi) * ringR;
    neural[i * 3 + 2] = Math.sin(phi) * ringR;

    // Vertex colors alternating cyan -> violet -> soft slate
    const mixRatio = (i % 10) / 10;
    const c = mixRatio < 0.55 ? CYAN : mixRatio < 0.88 ? VIOLET : SLATE;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return { dataSphere, network, neural, colors };
}

function MorphingParticleSphere({
  count,
  mode,
  reducedMotion,
}: {
  count: number;
  mode: SphereMode;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const geomRef = useRef<THREE.BufferGeometry>(null);

  const { dataSphere, network, neural, colors, livePositions, linePositions } = useMemo(() => {
    const built = buildMorphTargets(count);
    const live = new Float32Array(built.dataSphere);

    // Precompute sparse structural edges between nearby indices for lightweight network lines
    const edgePairs: number[] = [];
    const step = Math.max(4, Math.floor(count / 70));
    for (let i = 0; i < count; i += step) {
      const next = (i + step * 3) % count;
      const alt = (i + step * 7) % count;
      edgePairs.push(i, next, i, alt);
    }
    const linePos = new Float32Array(edgePairs.length * 3);
    return { ...built, livePositions: live, linePositions: linePos, edgePairs };
  }, [count]);

  const edgePairs = useMemo(() => {
    const pairs: [number, number][] = [];
    const step = Math.max(4, Math.floor(count / 65));
    for (let i = 0; i < count; i += step) {
      pairs.push([i, (i + step * 2) % count]);
      pairs.push([i, (i + step * 5) % count]);
    }
    return pairs;
  }, [count]);

  const scrollRef = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = mode === 0 ? dataSphere : mode === 1 ? network : neural;

    if (geomRef.current) {
      const attr = geomRef.current.getAttribute("position") as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.4 * dt);
      for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i]! + (target[i]! - arr[i]!) * lerpFactor;
      }
      attr.needsUpdate = true;

      if (linesRef.current) {
        const lineAttr = linesRef.current.geometry.getAttribute(
          "position",
        ) as THREE.BufferAttribute;
        const lArr = lineAttr.array as Float32Array;
        for (let p = 0; p < edgePairs.length; p++) {
          const [a, b] = edgePairs[p]!;
          const o = p * 6;
          lArr[o] = arr[a * 3]!;
          lArr[o + 1] = arr[a * 3 + 1]!;
          lArr[o + 2] = arr[a * 3 + 2]!;
          lArr[o + 3] = arr[b * 3]!;
          lArr[o + 4] = arr[b * 3 + 1]!;
          lArr[o + 5] = arr[b * 3 + 2]!;
        }
        lineAttr.needsUpdate = true;
      }
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.18 + scrollRef.current * 0.25,
        1 - Math.exp(-3 * dt),
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.12,
        1 - Math.exp(-3 * dt),
      );
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry ref={geomRef}>
          <bufferAttribute attach="attributes-position" args={[livePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.085}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#00D9FF" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>

      {/* Subtle orbital wireframe reference ring */}
      <mesh rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.008, 8, 96]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function CameraParallax({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, pointer } = useThree();
  const scroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scroll.current = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const k = 1 - Math.exp(-3 * Math.min(delta, 0.05));
    const tx = pointer.x * 0.45;
    const ty = pointer.y * 0.25 + scroll.current * 0.55;
    const tz = 6.2 + scroll.current * 1.4;
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (ty - camera.position.y) * k;
    camera.position.z += (tz - camera.position.z) * k;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene({ active, lite, reducedMotion, mode }: HeroSceneProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameloop = reducedMotion ? "demand" : active ? "always" : "never";

  return (
    <div ref={wrapRef} className="absolute inset-0" data-scene-ready="true">
      <Canvas
        frameloop={frameloop}
        dpr={lite ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 40 }}
        gl={{ antialias: !lite, powerPreference: "high-performance", alpha: true }}
      >
        <group position={[lite ? 0 : 1.55, lite ? 1.1 : 0.05, 0]} scale={lite ? 0.68 : 1}>
          <MorphingParticleSphere
            count={lite ? 320 : 680}
            mode={mode}
            reducedMotion={reducedMotion}
          />
        </group>
        <CameraParallax reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
