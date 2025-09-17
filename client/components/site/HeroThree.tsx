import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { Suspense } from "react";

function Knot() {
  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
      <mesh>
        <torusKnotGeometry args={[1.1, 0.38, 220, 16]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.6} roughness={0.2} envMapIntensity={1.2} />
      </mesh>
    </Float>
  );
}

export function HeroThree() {
  return (
    <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/2 lg:block">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 3, 2]} intensity={2} />
        <Suspense fallback={null}>
          <Knot />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
