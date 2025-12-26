'use client';

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Float, 
  MeshDistortMaterial, 
  MeshTransmissionMaterial,
  Sphere,
  Environment,
  PerspectiveCamera,
  Trail,
  Sparkles
} from '@react-three/drei';
import * as THREE from 'three';

// Neural network nodes and connections
function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  
  const nodeCount = 60;
  const connectionCount = 100;
  
  const { nodes, connections } = useMemo(() => {
    const nodePositions: THREE.Vector3[] = [];
    const connectionLines: { start: THREE.Vector3; end: THREE.Vector3; }[] = [];
    
    // Create nodes in a spherical distribution with layers
    for (let i = 0; i < nodeCount; i++) {
      const layer = Math.floor(i / 15);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 2 + layer * 1.2 + Math.random() * 0.5;
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      const z = radius * Math.cos(phi);
      
      nodePositions.push(new THREE.Vector3(x, y, z));
    }
    
    // Create connections between nearby nodes
    for (let i = 0; i < connectionCount; i++) {
      const startIdx = Math.floor(Math.random() * nodePositions.length);
      let endIdx = Math.floor(Math.random() * nodePositions.length);
      
      // Find a nearby node
      const start = nodePositions[startIdx];
      let minDist = Infinity;
      nodePositions.forEach((pos, idx) => {
        if (idx !== startIdx) {
          const dist = start.distanceTo(pos);
          if (dist < minDist && dist < 3) {
            minDist = dist;
            endIdx = idx;
          }
        }
      });
      
      connectionLines.push({
        start: nodePositions[startIdx],
        end: nodePositions[endIdx]
      });
    }
    
    return { nodes: nodePositions, connections: connectionLines };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Neural nodes */}
      {nodes.map((pos, i) => (
        <NeuralNode key={i} position={pos} index={i} />
      ))}
      
      {/* Connections with data pulses */}
      {connections.map((conn, i) => (
        <DataConnection key={i} start={conn.start} end={conn.end} index={i} />
      ))}
    </group>
  );
}

// Individual neural node with glow
function NeuralNode({ position, index }: { position: THREE.Vector3; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current && glowRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2 + index * 0.5) * 0.5 + 0.5;
      meshRef.current.scale.setScalar(0.08 + pulse * 0.04);
      glowRef.current.scale.setScalar(0.15 + pulse * 0.1);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.3 + pulse * 0.3;
    }
  });

  const color = index % 3 === 0 ? '#2AB5A5' : index % 3 === 1 ? '#3B82F6' : '#5F5FFF';

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={glowRef} scale={0.2}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

// Data pulse traveling along connection
function DataConnection({ start, end, index }: { start: THREE.Vector3; end: THREE.Vector3; index: number }) {
  const lineRef = useRef<THREE.Line>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  
  const points = useMemo(() => {
    const curve = new THREE.LineCurve3(start, end);
    return curve.getPoints(20);
  }, [start, end]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  useFrame((state) => {
    if (pulseRef.current) {
      const t = ((state.clock.elapsedTime * 0.5 + index * 0.1) % 1);
      const pos = new THREE.Vector3().lerpVectors(start, end, t);
      pulseRef.current.position.copy(pos);
      pulseRef.current.scale.setScalar(0.05 + Math.sin(t * Math.PI) * 0.03);
    }
  });

  return (
    <group>
      <line ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#2AB5A5" transparent opacity={0.15} />
      </line>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#2AB5A5" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

// Central AI core with distortion effect
function AICore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRefs = useRef<THREE.Mesh[]>([]);
  const glowRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      coreRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
    
    // Pulsing glow effect
    if (glowRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1.1;
      glowRef.current.scale.setScalar(pulse * 1.8);
    }
    
    ringRefs.current.forEach((ring, i) => {
      if (ring) {
        ring.rotation.x = state.clock.elapsedTime * (0.3 + i * 0.1);
        ring.rotation.y = state.clock.elapsedTime * (0.2 + i * 0.15);
      }
    });
  });

  return (
    <group>
      {/* Core sphere with distortion material */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#2AB5A5"
            distort={0.5}
            speed={4}
            roughness={0}
            metalness={0.9}
            emissive="#2AB5A5"
            emissiveIntensity={0.6}
          />
        </mesh>
      </Float>
      
      {/* Inner glow - brighter */}
      <mesh scale={1.4}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#2AB5A5" transparent opacity={0.2} side={THREE.BackSide} />
      </mesh>
      
      {/* Pulsing outer glow */}
      <mesh ref={glowRef} scale={1.8}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.1} side={THREE.BackSide} />
      </mesh>
      
      {/* Outermost glow */}
      <mesh scale={2.5}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#5F5FFF" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
      
      {/* Orbital rings - more prominent */}
      {[0, 1, 2, 3].map((i) => (
        <mesh 
          key={i} 
          ref={(el) => { if (el) ringRefs.current[i] = el; }}
          rotation={[Math.PI / 3 * i, Math.PI / 4 * i, Math.PI / 6 * i]}
        >
          <torusGeometry args={[1.5 + i * 0.5, 0.015, 16, 100]} />
          <meshBasicMaterial 
            color={['#2AB5A5', '#3B82F6', '#5F5FFF', '#8B5CF6'][i]} 
            transparent 
            opacity={0.8 - i * 0.15} 
          />
        </mesh>
      ))}
    </group>
  );
}

// Floating data cubes
function DataCubes() {
  const cubes = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 12
      ] as [number, number, number],
      rotation: Math.random() * Math.PI,
      scale: 0.1 + Math.random() * 0.15,
      speed: 0.5 + Math.random() * 1,
      color: ['#2AB5A5', '#3B82F6', '#5F5FFF'][Math.floor(Math.random() * 3)]
    }));
  }, []);

  return (
    <>
      {cubes.map((cube, i) => (
        <FloatingCube key={i} {...cube} index={i} />
      ))}
    </>
  );
}

function FloatingCube({ position, rotation, scale, speed, color, index }: {
  position: [number, number, number];
  rotation: number;
  scale: number;
  speed: number;
  color: string;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + index) * 0.5;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
}

// Particle field - enhanced visibility
function ParticleField({ count = 1000 }) {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    const color1 = new THREE.Color('#2AB5A5');
    const color2 = new THREE.Color('#3B82F6');
    const color3 = new THREE.Color('#5F5FFF');
    const color4 = new THREE.Color('#8B5CF6');
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 4 + Math.random() * 12;
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      const colorChoice = Math.random();
      const color = colorChoice < 0.25 ? color1 : colorChoice < 0.5 ? color2 : colorChoice < 0.75 ? color3 : color4;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      
      sizes[i] = Math.random() * 3 + 1;
    }
    
    return { positions, colors, sizes };
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.15;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        sizeAttenuation
        transparent
        opacity={1}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Energy beams shooting outward
function EnergyBeams() {
  const beams = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      angle: (i / 8) * Math.PI * 2,
      delay: i * 0.5,
      color: i % 2 === 0 ? '#2AB5A5' : '#3B82F6'
    }));
  }, []);

  return (
    <>
      {beams.map((beam, i) => (
        <EnergyBeam key={i} {...beam} />
      ))}
    </>
  );
}

function EnergyBeam({ angle, delay, color }: { angle: number; delay: number; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = ((state.clock.elapsedTime + delay) % 3) / 3;
      const length = t * 8;
      meshRef.current.scale.set(0.02, length, 0.02);
      meshRef.current.position.x = Math.cos(angle) * (1 + length / 2);
      meshRef.current.position.z = Math.sin(angle) * (1 + length / 2);
      (meshRef.current.material as THREE.MeshBasicMaterial).opacity = Math.sin(t * Math.PI) * 0.6;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[0, 0, Math.PI / 2 + angle]}>
      <cylinderGeometry args={[1, 1, 1, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} />
    </mesh>
  );
}

// Mouse-reactive camera
function ReactiveCamera() {
  const { camera, pointer } = useThree();
  
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 1.5, 0.02);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.8 + 0.5, 0.02);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Hexagonal grid floor
function HexGrid() {
  const gridRef = useRef<THREE.Group>(null);
  
  const hexagons = useMemo(() => {
    const hexs: { x: number; z: number; delay: number }[] = [];
    const size = 0.5;
    const spacing = size * 1.8;
    
    for (let q = -8; q <= 8; q++) {
      for (let r = -8; r <= 8; r++) {
        const x = spacing * (q + r / 2);
        const z = spacing * r * 0.866;
        if (Math.sqrt(x * x + z * z) < 8) {
          hexs.push({ x, z, delay: Math.random() * 2 });
        }
      }
    }
    return hexs;
  }, []);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.children.forEach((child, i) => {
        const hex = hexagons[i];
        if (hex) {
          const wave = Math.sin(state.clock.elapsedTime * 2 + hex.delay + hex.x * 0.5 + hex.z * 0.5);
          (child as THREE.Mesh).position.y = wave * 0.05 - 3;
          ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.1 + wave * 0.05 + 0.05;
        }
      });
    }
  });

  return (
    <group ref={gridRef} position={[0, -3, 0]}>
      {hexagons.map((hex, i) => (
        <mesh key={i} position={[hex.x, 0, hex.z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.4, 6]} />
          <meshBasicMaterial color="#2AB5A5" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

// Main scene
function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.5, 7]} fov={65} />
      <ReactiveCamera />
      
      {/* Enhanced Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#3B82F6" />
      <pointLight position={[-10, -10, -10]} intensity={0.6} color="#2AB5A5" />
      <pointLight position={[0, 5, 0]} intensity={0.8} color="#5F5FFF" />
      <spotLight position={[0, 10, 0]} intensity={0.5} angle={0.5} penumbra={1} color="#2AB5A5" />
      
      {/* Central AI Core */}
      <AICore />
      
      {/* Neural Network */}
      <NeuralNetwork />
      
      {/* Particle field */}
      <ParticleField count={1200} />
      
      {/* Floating data cubes */}
      <DataCubes />
      
      {/* Energy beams */}
      <EnergyBeams />
      
      {/* Sparkles */}
      <Sparkles 
        count={300} 
        size={3} 
        scale={18} 
        speed={0.8} 
        color="#2AB5A5" 
        opacity={0.8}
      />
      
      {/* Additional sparkles for depth */}
      <Sparkles 
        count={150} 
        size={2} 
        scale={12} 
        speed={0.4} 
        color="#3B82F6" 
        opacity={0.6}
      />
      
      {/* Hexagonal floor grid */}
      <HexGrid />
      
      {/* Fog for depth - pushed back */}
      <fog attach="fog" args={['#0E0F14', 12, 30]} />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
        style={{ background: '#0E0F14' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      
      {/* Gradient overlay for text readability - more subtle to show 3D elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0F14]/20 via-transparent to-[#0E0F14]/40 pointer-events-none" />
      
      {/* Radial glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,181,165,0.15)_0%,transparent_50%)] pointer-events-none" />
    </div>
  );
}
