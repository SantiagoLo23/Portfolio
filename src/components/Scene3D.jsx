import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Html,
  Environment,
  useAnimations,
} from "@react-three/drei";
import { Suspense, useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { keyframes } from "styled-components";

const SceneContainer = styled.div`
  width: 100%;
  height: 100vh;
  position: relative;
  background: linear-gradient(to bottom, #0f172a, #1e293b);
`;

const LoadingScreen = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: white;
  font-size: 24px;
  font-family: "Arial", sans-serif;
`;

const Instructions = styled.div`
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-family: "Arial", sans-serif;
  font-size: 14px;
  z-index: 10;
  backdrop-filter: blur(10px);
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const FloatingLabel = styled.div`
  background: ${(props) => props.$color || "#3b82f6"};
  color: white;
  font-family: "Arial", sans-serif;
  font-weight: bold;
  white-space: nowrap;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  pointer-events: none;
  letter-spacing: 0.5px;
  font-size: ${(props) => (props.$isHovered ? "1rem" : "0.6rem")};
  padding: ${(props) => (props.$isHovered ? "0.7rem 1.4rem" : "0.5rem 1.2rem")};
  transform: ${(props) => (props.$isHovered ? "scale(1.1)" : "scale(1)")};
  transition: all 0.25s ease;
  opacity: 0;
  animation: ${fadeIn} 0.6s ease forwards;
`;

const DEBUG_MODE = false; // Set to true to visualize the clickable regions and debug information

const staticRegions = [
  {
    name: "About me",
    section: "about",
    color: "#3b82f6",
    labelPosition: [-15.5, 18, 10],
    check: (point) => {
      return (
        point.y > -20 &&
        point.y < 25 &&
        point.x > -27.5 &&
        point.x < -4.5 &&
        point.z > -4.4 &&
        point.z < 25
      );
    },
  },
  {
    name: "Skills",
    section: "skills",
    color: "#8b5cf6",
    labelPosition: [3, 23, 10],
    check: (point) => {
      return (
        point.y > -20 &&
        point.y < 25 &&
        point.x > -4.4 &&
        point.x < 19 &&
        point.z > -4.4 &&
        point.z < 25
      );
    },
  },
  {
    name: "Contact me",
    section: "contact",
    color: "#ef4444",
    labelPosition: [-5.5, 20, -12],
    check: (point) => {
      return (
        point.y > -20 &&
        point.y < 25 &&
        point.x > -21.5 &&
        point.x < 19 &&
        point.z > -19.4 &&
        point.z < -4.5
      );
    },
  },
  {
    name: "Work Experience",
    section: "projects",
    color: "#10b981",
    labelPosition: [-30, -15, -25],
    boxes: [
      { x: [-21.6, 19], y: [-20, -5], z: [-30, -19.5] },
      { x: [-35.5, -21.6], y: [-20, -5], z: [-30, -4.5] },
      { x: [-35.5, -27.6], y: [-20, -5], z: [-4.5, 25] },
    ],
    check: (point) => {
      return (
        (point.x > -21.6 &&
          point.x < 19 &&
          point.y > -20 &&
          point.y < -5 &&
          point.z > -30 &&
          point.z < -19.5) ||
        (point.x > -35.5 &&
          point.x < -21.6 &&
          point.y > -20 &&
          point.y < -5 &&
          point.z > -30 &&
          point.z < -4.5) ||
        (point.x > -35.5 &&
          point.x < -27.6 &&
          point.y > -20 &&
          point.y < -5 &&
          point.z > -4.5 &&
          point.z < 25)
      );
    },
  },
];

function StaticRegionLabel({
  position,
  label,
  color,
  isHovered,
  isModalOpen,
  cameraReady,
}) {
  if (!cameraReady || isModalOpen) return null;

  return (
    <Html position={position} center zIndexRange={[0, 0]}>
      <FloatingLabel $color={color} $isHovered={isHovered}>
        📍 {label}
      </FloatingLabel>
    </Html>
  );
}

function DebugBox({ region }) {
  if (!DEBUG_MODE) return null;

  if (region.boxes) {
    return region.boxes.map((b, i) => {
      const centerX = (b.x[0] + b.x[1]) / 2;
      const centerY = (b.y[0] + b.y[1]) / 2;
      const centerZ = (b.z[0] + b.z[1]) / 2;
      const width = Math.abs(b.x[1] - b.x[0]);
      const height = Math.abs(b.y[1] - b.y[0]);
      const depth = Math.abs(b.z[1] - b.z[0]);

      return (
        <mesh key={i} position={[centerX, centerY, centerZ]}>
          <boxGeometry args={[width, height, depth]} />
          <meshBasicMaterial
            color={region.color}
            transparent
            opacity={0.4}
            wireframe
          />
        </mesh>
      );
    });
  }

  const xMin = region.check.toString().match(/x > ([-\d.]+)/)?.[1];
  const xMax = region.check.toString().match(/x < ([-\d.]+)/)?.[1];
  const yMin = region.check.toString().match(/y > ([-\d.]+)/)?.[1];
  const yMax = region.check.toString().match(/y < ([-\d.]+)/)?.[1];
  const zMin = region.check.toString().match(/z > ([-\d.]+)/)?.[1];
  const zMax = region.check.toString().match(/z < ([-\d.]+)/)?.[1];

  if (!xMin || !xMax || !zMin || !zMax) return null;

  const centerX = (parseFloat(xMin) + parseFloat(xMax)) / 2;
  const centerY = (parseFloat(yMin) + parseFloat(yMax)) / 2;
  const centerZ = (parseFloat(zMin) + parseFloat(zMax)) / 2;
  const width = Math.abs(parseFloat(xMax) - parseFloat(xMin));
  const height = Math.abs(parseFloat(yMax) - parseFloat(yMin));
  const depth = Math.abs(parseFloat(zMax) - parseFloat(zMin));

  return (
    <mesh position={[centerX, centerY, centerZ]}>
      <boxGeometry args={[width, height, depth]} />
      <meshBasicMaterial
        color={region.color}
        transparent
        opacity={0.4}
        wireframe
      />
    </mesh>
  );
}

function Model({ onSectionClick, isModalOpen, cameraReady }) {
  const modelRef = useRef();
  const { scene, animations } = useGLTF("/models/scene.glb");
  const { actions } = useAnimations(animations, modelRef);
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const mouseDownPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      Object.values(actions).forEach((action) => {
        action.play();
      });
    }
  }, [actions]);

  const handlePointerDown = (event) => {
    mouseDownPos.current = { x: event.clientX, y: event.clientY };
    setIsDragging(false);
  };

  const handlePointerMove = (event) => {
    const dx = Math.abs(event.clientX - mouseDownPos.current.x);
    const dy = Math.abs(event.clientY - mouseDownPos.current.y);

    if (dx > 5 || dy > 5) {
      setIsDragging(true);
    }
  };

  const handleClick = (event) => {
    if (isDragging) {
      return;
    }

    event.stopPropagation();
    const point = event.point;

    if (DEBUG_MODE) {
      console.log("📍 Clicked at position:", {
        x: point.x.toFixed(2),
        y: point.y.toFixed(2),
        z: point.z.toFixed(2),
      });
    }

    for (const region of staticRegions) {
      if (region.check(point)) {
        console.log("✅ Clicked region:", region.name);
        onSectionClick(region.section);
        return;
      }
    }

    if (DEBUG_MODE) {
      console.log("❌ Click outside any region");
    }
  };

  const handlePointerOver = (event) => {
    event.stopPropagation();
    const point = event.point;

    for (const region of staticRegions) {
      if (region.check(point)) {
        document.body.style.cursor = "pointer";
        setHoveredRegion(region.name);
        return;
      }
    }
    document.body.style.cursor = "default";
    setHoveredRegion(null);
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "default";
    setHoveredRegion(null);
  };

  return (
    <>
      {/* 3D Model */}
      <primitive
        ref={modelRef}
        object={scene}
        scale={0.1}
        position={[0, 0, 0]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      />

      {/* Debug boxes */}
      {DEBUG_MODE &&
        staticRegions.map((region, index) => (
          <DebugBox key={`debug-${index}`} region={region} />
        ))}

      {/* Labels */}
      {!isModalOpen &&
        staticRegions.map((region, index) => (
          <StaticRegionLabel
            key={`${index}-${isModalOpen}`}
            position={region.labelPosition}
            label={region.name}
            color={region.color}
            isHovered={hoveredRegion === region.name}
            isModalOpen={isModalOpen}
            cameraReady={cameraReady}
          />
        ))}
    </>
  );
}

function Scene3D({ onSectionClick, isModalOpen }) {
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setCameraReady(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SceneContainer>
      <Canvas
        camera={{ position: [40, 30, 40], fov: 60 }}
        shadows
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, 10, -10]} intensity={0.5} />

          <Environment preset="sunset" />

          {/* 3D Model */}
          <Model
            onSectionClick={onSectionClick}
            isModalOpen={isModalOpen}
            cameraReady={cameraReady}
          />

          <OrbitControls
            enablePan
            enableZoom
            enableRotate
            maxPolarAngle={Math.PI / 2}
            minDistance={40}
            maxDistance={80}
          />
        </Suspense>
      </Canvas>

      <Instructions>
        🖱️ Click on labeled areas or click & drag to explore
      </Instructions>
    </SceneContainer>
  );
}

export default function Scene3DWrapper({ onSectionClick, isModalOpen }) {
  return (
    <Suspense
      fallback={
        <LoadingScreen>
          <div>Loading 3D Portfolio...</div>
        </LoadingScreen>
      }
    >
      <Scene3D onSectionClick={onSectionClick} isModalOpen={isModalOpen} />
    </Suspense>
  );
}
