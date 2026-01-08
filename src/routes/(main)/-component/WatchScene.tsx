import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Html, useProgress } from "@react-three/drei";
import { useRef, Suspense, useState, useEffect } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

interface WatchModelProps {
  rotationY: number;
  rotationX: number;
  rotationZ: number;
  scale: number;
  positionX: number;
  positionY: number;
}

function WatchModel({ 
  rotationY, 
  rotationX, 
  rotationZ,
  scale, 
  positionX, 
  positionY,
  autoRotate,
}: WatchModelProps & { autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/watch/Meshy_AI_Daytona_Elegance_0108131841_texture.glb");
  const autoRotateRef = useRef(0);

  useFrame((_, delta) => {
    if (groupRef.current) {
      if (autoRotate) {
        autoRotateRef.current += delta * 0.3;
        groupRef.current.rotation.y = autoRotateRef.current;
        groupRef.current.rotation.x = Math.sin(autoRotateRef.current * 0.5) * 0.15;
        groupRef.current.rotation.z = Math.sin(autoRotateRef.current * 0.3) * 0.05;
        groupRef.current.position.y = Math.sin(autoRotateRef.current * 0.8) * 0.1;
        groupRef.current.position.x = 0;
        
        const breatheScale = scale + Math.sin(autoRotateRef.current * 0.5) * 0.03;
        groupRef.current.scale.setScalar(THREE.MathUtils.lerp(
          groupRef.current.scale.x,
          breatheScale,
          0.1
        ));
      } else {
        autoRotateRef.current = groupRef.current.rotation.y;
        
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          rotationY,
          0.06
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          rotationX,
          0.06
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          rotationZ,
          0.06
        );
        
        groupRef.current.position.x = THREE.MathUtils.lerp(
          groupRef.current.position.x,
          positionX,
          0.06
        );
        groupRef.current.position.y = THREE.MathUtils.lerp(
          groupRef.current.position.y,
          positionY,
          0.06
        );
        
        const currentScale = groupRef.current.scale.x;
        const newScale = THREE.MathUtils.lerp(currentScale, scale, 0.06);
        groupRef.current.scale.setScalar(newScale);
      }
    }
  });

  return (
    <group ref={groupRef} scale={[30, 30, 30]}>
      <primitive object={scene} />
    </group>
  );
}

function LoadingFallback() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-2 border-[#c9a227]/30 border-t-[#c9a227] rounded-full animate-spin" />
        <span className="text-[#c9a227] text-sm tracking-widest font-light">
          {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

function LoadingOverlay({ isLoading }: { isLoading: boolean }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-10 flex items-center justify-center bg-[#0a0a0a]"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 border-2 border-[#c9a227]/20 border-t-[#c9a227] rounded-full"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[#c9a227]/70 text-xs tracking-[0.3em] uppercase"
            >
              Loading
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface WatchSceneProps {
  rotationY?: number;
  rotationX?: number;
  rotationZ?: number;
  scale?: number;
  positionX?: number;
  positionY?: number;
  opacity?: number;
  autoRotate?: boolean;
}

export function WatchScene({
  rotationY = 0,
  rotationX = 0,
  rotationZ = 0,
  scale = 1,
  positionX = 0,
  positionY = 0,
  opacity = 1,
  autoRotate = false,
}: WatchSceneProps) {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="relative h-full w-full transition-opacity duration-500" 
      style={{ opacity }}
    >
      <LoadingOverlay isLoading={isLoading} />
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <color attach="background" args={["#0a0a0a"]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, -10, 5]} intensity={1} />
        <directionalLight position={[0, 5, 10]} intensity={1.2} />
        <spotLight
          position={[5, 5, 10]}
          angle={0.5}
          penumbra={0.5}
          intensity={2}
          color="#ffffff"
        />
        <pointLight position={[-5, 5, 5]} intensity={1} color="#c9a227" />

        <Suspense fallback={<LoadingFallback />}>
          <WatchModel 
            rotationY={rotationY} 
            rotationX={rotationX}
            rotationZ={rotationZ}
            scale={scale}
            positionX={positionX}
            positionY={positionY}
            autoRotate={autoRotate}
          />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/watch/Meshy_AI_Daytona_Elegance_0108131841_texture.glb");
