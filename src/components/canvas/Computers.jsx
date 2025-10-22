
import React, { Suspense, useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");

  const computerRef = useRef(); // Reference to the computer model

  // Make the model rotate continuously on the Y axis
  useFrame(() => {
    if (computerRef.current) {
      computerRef.current.rotation.y += 0.0005; // Adjust the rotation speed as needed
    }
  });

  return (
    <mesh>
      {/* Increased intensity of existing lights */}
      <hemisphereLight intensity={0.5} groundColor="black" />
      
      {/* Spotlights and pointlights with higher intensities */}
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={3}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={2.5} position={[10, 10, 10]} />
      <pointLight intensity={2.5} position={[-10, -10, -10]} />
      
      <ambientLight intensity={0.7} />
      
      {/* The computer model itself */}
      <primitive
        ref={computerRef} // Assign the reference to the model
        object={computer.scene}
        scale={isMobile ? 0.35 : 0.75}
        position={isMobile ? [0, -1, -0.9] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
        envMapIntensity={1.2}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop="always"  // Continuous rendering for smooth rotation
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
