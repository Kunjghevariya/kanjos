import { Canvas } from '@react-three/fiber';
import { Environment, Float, PerspectiveCamera } from '@react-three/drei';
import Diamond from './Diamond';
import Particles from './Particles';

export default function HeroScene() {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      performance={{ min: 0.6 }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
      <ambientLight intensity={0.45} />
      <pointLight position={[10, 10, 10]} intensity={0.9} color="#22D3EE" />
      <pointLight position={[-10, -10, -10]} intensity={0.45} color="#A78BFA" />
      <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.8}>
        <Diamond />
      </Float>
      <Particles count={320} />
      <Environment preset="city" />
    </Canvas>
  );
}
