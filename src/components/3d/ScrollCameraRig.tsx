import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type SectionWaypoint = {
  id: string;
  name: string;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
};

// Defined 3D camera path waypoints corresponding to key portfolio page sections
export const SECTION_WAYPOINTS: SectionWaypoint[] = [
  {
    id: "hero",
    name: "Hero Overview",
    position: [0, 0.6, 6.2],
    lookAt: [0, 0, 0],
    fov: 45,
  },
  {
    id: "about",
    name: "About & Engineering Core",
    position: [-2.4, 1.2, 4.5],
    lookAt: [0.8, -0.2, 0],
    fov: 42,
  },
  {
    id: "skills",
    name: "Skills Orbit",
    position: [0, 3.8, 4.8],
    lookAt: [0, 0, -0.5],
    fov: 50,
  },
  {
    id: "experience",
    name: "Experience Timeline",
    position: [2.8, -0.8, 4.2],
    lookAt: [-0.6, -0.4, 0],
    fov: 44,
  },
  {
    id: "projects",
    name: "Project Showcase",
    position: [0, -1.8, 5.5],
    lookAt: [0, 0.4, 0],
    fov: 46,
  },
  {
    id: "contact",
    name: "Contact Portal",
    position: [1.8, 1.8, 3.2],
    lookAt: [0, 0, 0],
    fov: 40,
  },
];

interface ScrollCameraRigProps {
  scrollProgress?: number;
  manualControl?: boolean;
  onSectionChange?: (sectionId: string, index: number) => void;
}

export function ScrollCameraRig({
  scrollProgress,
  manualControl = false,
  onSectionChange,
}: ScrollCameraRigProps) {
  const { camera, viewport } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0.6, 6.2));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const scrollRef = useRef<number>(0);
  const activeSectionRef = useRef<number>(0);

  // Construct a CatmullRomCurve3 spline path from keypoints
  const splinePath = useMemo(() => {
    const points = SECTION_WAYPOINTS.map((w) => new THREE.Vector3(...w.position));
    return new THREE.CatmullRomCurve3(points, false, "centripetal", 0.5);
  }, []);

  const lookAtPath = useMemo(() => {
    const points = SECTION_WAYPOINTS.map((w) => new THREE.Vector3(...w.lookAt));
    return new THREE.CatmullRomCurve3(points, false, "centripetal", 0.5);
  }, []);

  useEffect(() => {
    if (manualControl && scrollProgress !== undefined) {
      scrollRef.current = Math.min(1, Math.max(0, scrollProgress));
      return;
    }

    const handleScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      scrollRef.current = ratio;

      // Determine current section index
      const sectionCount = SECTION_WAYPOINTS.length;
      const index = Math.min(sectionCount - 1, Math.floor(ratio * sectionCount));

      if (index !== activeSectionRef.current) {
        activeSectionRef.current = index;
        onSectionChange?.(SECTION_WAYPOINTS[index].id, index);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [manualControl, scrollProgress, onSectionChange]);

  useFrame((state, delta) => {
    const p = scrollRef.current;

    // Get interpolated position along spline curve path
    splinePath.getPointAt(p, targetPos.current);
    lookAtPath.getPointAt(p, targetLookAt.current);

    // Adapt position for responsive viewports (mobile offset)
    const isMobile = viewport.width < 6;
    if (isMobile) {
      targetPos.current.z += 1.4;
      targetPos.current.y -= 0.3;
    }

    // Add subtle pointer micro-interaction parallax
    const pointerX = state.pointer.x * 0.35;
    const pointerY = state.pointer.y * 0.25;

    // Smoothly lerp camera position and lookAt target
    const lerpSpeed = Math.min(1, delta * 3.8);
    currentPos.current.lerp(targetPos.current, lerpSpeed);
    currentLookAt.current.lerp(targetLookAt.current, lerpSpeed);

    camera.position.set(
      currentPos.current.x + pointerX,
      currentPos.current.y + pointerY,
      currentPos.current.z,
    );

    camera.lookAt(
      currentLookAt.current.x + pointerX * 0.5,
      currentLookAt.current.y + pointerY * 0.5,
      currentLookAt.current.z,
    );
  });

  return null;
}
