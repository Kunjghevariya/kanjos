import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

export default function Diamond() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} scale={2.5}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color="#22D3EE"
        emissive="#0F172A"
        roughness={0.1}
        metalness={0.8}
        transmission={0.9}
        thickness={0.5}
        clearcoat={1}
        clearcoatRoughness={0.1}
        wireframe={true}
      />
    </mesh>
  );
}
