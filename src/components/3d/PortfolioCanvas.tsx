import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Text, useProgress } from "@react-three/drei";
import Spline from "@splinetool/react-spline";
import type { Group } from "three";
import * as THREE from "three";
import { resumeData } from "../../data/resumeData";
import { ScrollCameraRig } from "./ScrollCameraRig";
import { SplineScene } from "./SplineScene";

function Loader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="loader-3d">
        <span>{Math.round(progress)}% 3D Loading...</span>
        <div>
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </Html>
  );
}

function FloatingSkillOrbits() {
  const group = useRef<Group>(null);
  const skills = useMemo(
    () => resumeData.skills.flatMap((s) => s.items).slice(0, 18),
    [],
  );

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.04;
    }
  });

  return (
    <group ref={group}>
      {skills.map((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 3.6 + (index % 3) * 0.45;
        const y = Math.sin(index * 1.5) * 1.6;

        return (
          <Float key={skill} speed={1.2 + (index % 4) * 0.1} floatIntensity={0.3}>
            <group position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}>
              <mesh>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial
                  color={index % 3 === 0 ? "#69f5c8" : index % 2 === 0 ? "#35d6ff" : "#ff6edb"}
                  emissive={index % 3 === 0 ? "#69f5c8" : "#35d6ff"}
                  emissiveIntensity={0.6}
                />
              </mesh>
              <Text
                position={[0.12, 0, 0]}
                fontSize={0.075}
                color="#eef6ff"
                anchorX="left"
                anchorY="middle"
              >
                {skill}
              </Text>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

function StarParticleField() {
  const particles = useMemo(() => {
    return Array.from({ length: 140 }, () => ({
      position: [
        THREE.MathUtils.randFloatSpread(16),
        THREE.MathUtils.randFloatSpread(12),
        THREE.MathUtils.randFloatSpread(12),
      ] as [number, number, number],
      scale: THREE.MathUtils.randFloat(0.015, 0.038),
    }));
  }, []);

  return (
    <group>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.scale, 8, 8]} />
          <meshBasicMaterial
            color={i % 4 === 0 ? "#69f5c8" : i % 3 === 0 ? "#ff6edb" : "#35d6ff"}
            transparent
            opacity={0.48}
          />
        </mesh>
      ))}
    </group>
  );
}

interface PortfolioCanvasProps {
  splineUrl?: string;
  onSectionChange?: (sectionId: string, index: number) => void;
}

export function PortfolioCanvas({ splineUrl, onSectionChange }: PortfolioCanvasProps) {
  return (
    <div className="canvas-shell" aria-hidden="true">
      {splineUrl ? (
        <div className="spline-embed-layer">
          <Spline scene={splineUrl} />
        </div>
      ) : (
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.6, 6.2], fov: 45 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#05070d"]} />
          <fog attach="fog" args={["#05070d", 8, 18]} />
          <ambientLight intensity={0.45} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.4}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-4, 2, 3]} intensity={2.4} color="#35d6ff" />
          <pointLight position={[4, -2, 2]} intensity={1.8} color="#ff6edb" />

          <Suspense fallback={<Loader />}>
            <ScrollCameraRig onSectionChange={onSectionChange} />
            <SplineScene position={[0, 0, 0]} scale={1} />
            <FloatingSkillOrbits />
            <StarParticleField />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
