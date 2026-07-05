import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Signature hero visual: an organic neural-mesh "brain" built from
 * a distorted icosphere point cloud with pulsing synapse connections.
 * Reacts subtly to pointer position for a living, ambient feel.
 */

const NODE_COUNT = 220;

function generateBrainPoints(count: number): Float32Array {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Fibonacci sphere distribution, then organic noise displacement
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

    const radius = 1.6 + Math.sin(i * 12.9898) * 0.18;
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
    const z = radius * Math.cos(phi);

    points[i * 3] = x;
    points[i * 3 + 1] = y;
    points[i * 3 + 2] = z;
  }
  return points;
}

function buildConnections(positions: Float32Array, maxDist: number): Float32Array {
  const segments: number[] = [];
  const count = positions.length / 3;
  for (let i = 0; i < count; i++) {
    const ax = positions[i * 3];
    const ay = positions[i * 3 + 1];
    const az = positions[i * 3 + 2];
    let linked = 0;
    for (let j = i + 1; j < count && linked < 3; j++) {
      const bx = positions[j * 3];
      const by = positions[j * 3 + 1];
      const bz = positions[j * 3 + 2];
      const d = Math.hypot(ax - bx, ay - by, az - bz);
      if (d < maxDist) {
        segments.push(ax, ay, az, bx, by, bz);
        linked++;
      }
    }
  }
  return new Float32Array(segments);
}

function BrainCore() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => generateBrainPoints(NODE_COUNT), []);
  const linePositions = useMemo(() => buildConnections(positions, 0.42), [positions]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.09;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.08;

      // subtle pointer-follow tilt
      const targetX = state.pointer.y * 0.15;
      const targetY = state.pointer.x * 0.2;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.02;
    }
    if (pointsRef.current) {
      const material = pointsRef.current.material as THREE.PointsMaterial;
      material.size = 0.045 + Math.sin(t * 2) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#3D8BFF" transparent opacity={0.28} />
      </lineSegments>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#8FF7FF"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>

      <mesh>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshBasicMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

function AmbientParticles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 300;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#3D8BFF" size={0.02} transparent opacity={0.4} />
    </points>
  );
}

export default function NeuralBrain({ className = '' }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <BrainCore />
        <AmbientParticles />
      </Canvas>
    </div>
  );
}
