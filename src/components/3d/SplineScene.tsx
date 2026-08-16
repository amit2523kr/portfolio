import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
import { resumeData } from "../../data/resumeData";

interface SplineSceneProps {
  position?: [number, number, number];
  scale?: number;
}

// Procedural R3F 3D Spline curve tube scene with glowing energy nodes & glass core
export function SplineScene({
  position = [0, 0, 0],
  scale = 1,
}: SplineSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const tubeRef = useRef<THREE.Mesh>(null);

  // Generate a multi-point 3D spline curve trajectory
  const { curvePoints, splineCurve } = useMemo(() => {
    const points = [
      new THREE.Vector3(-2.4, -1.2, 0),
      new THREE.Vector3(-1.1, 1.5, 0.8),
      new THREE.Vector3(0.5, -0.9, -0.6),
      new THREE.Vector3(1.9, 1.2, 0.5),
      new THREE.Vector3(2.6, -0.6, 0),
    ];
    const curve = new THREE.CatmullRomCurve3(points, true, "centripetal", 0.5);
    return { curvePoints: points, splineCurve: curve };
  }, []);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(splineCurve, 120, 0.045, 16, true);
  }, [splineCurve]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.12;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
    }
    if (tubeRef.current) {
      const mat = tubeRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.6 + Math.sin(state.clock.elapsedTime * 2.5) * 0.25;
    }
  });

  return (
    <group position={position} scale={scale} ref={groupRef}>
      {/* 3D Spline Curve Tube */}
      <mesh ref={tubeRef} geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#35d6ff"
          emissive="#69f5c8"
          emissiveIntensity={0.7}
          roughness={0.15}
          metalness={0.8}
        />
      </mesh>

      {/* Orbiting Tech Nodes on Spline Points */}
      {curvePoints.map((point, index) => (
        <Float key={index} speed={1.8 + index * 0.2} floatIntensity={0.4}>
          <group position={[point.x, point.y, point.z]}>
            <mesh>
              <octahedronGeometry args={[0.22, 0]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? "#69f5c8" : "#ff6edb"}
                emissive={index % 2 === 0 ? "#35d6ff" : "#ff6edb"}
                emissiveIntensity={0.8}
                roughness={0.2}
              />
            </mesh>
            <pointLight
              color={index % 2 === 0 ? "#35d6ff" : "#ff6edb"}
              intensity={1.2}
              distance={2.5}
            />
          </group>
        </Float>
      ))}

      {/* Central Interactive Glass Prism Core */}
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.5}>
        <group position={[0, 0.1, 0]}>
          <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[0.85, 0]} />
            <meshPhysicalMaterial
              color="#0a192f"
              emissive="#35d6ff"
              emissiveIntensity={0.35}
              roughness={0.1}
              metalness={0.1}
              transmission={0.85}
              ior={1.5}
              thickness={0.5}
            />
          </mesh>
          <Text
            position={[0, 0, 0.95]}
            fontSize={0.15}
            color="#69f5c8"
            anchorX="center"
            anchorY="middle"
          >
            {resumeData.fullName}
          </Text>
        </group>
      </Float>
    </group>
  );
}
