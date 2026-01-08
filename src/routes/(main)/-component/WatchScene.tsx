import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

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
  return null;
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
  return (
    <div 
      className="h-full w-full transition-opacity duration-500" 
      style={{ opacity }}
    >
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
