import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

function PhoneFrameParticles({ count = 4000, isMobile = false }) {
  const mesh = useRef<THREE.Points>(null!);

  // Phone dimensions
  const width = 1.4;
  const height = 2.8;
  const radius = 0.3; // Slightly larger radius for the particle flow

  // Helper to get point on rounded rect
  const getPointOnRect = (t: number) => {
    // ... (same logic)
    // t is 0 to 1 along the perimeter
    const perimeter =
      2 * (width - 2 * radius) + 2 * (height - 2 * radius) + 2 * Math.PI * radius;
    let distance = t * perimeter;

    const wLine = width - 2 * radius;
    const hLine = height - 2 * radius;

    // Bottom edge
    if (distance < wLine) {
      return { x: distance - wLine / 2, y: -height / 2 };
    }
    distance -= wLine;

    // Bottom-Right corner
    if (distance < (Math.PI * radius) / 2) {
      const angle = -Math.PI / 2 + (distance / ((Math.PI * radius) / 2)) * (Math.PI / 2);
      return {
        x: wLine / 2 + Math.cos(angle) * radius,
        y: -hLine / 2 + Math.sin(angle) * radius,
      };
    }
    distance -= (Math.PI * radius) / 2;

    // Right edge
    if (distance < hLine) {
      return { x: width / 2, y: -hLine / 2 + distance };
    }
    distance -= hLine;

    // Top-Right corner
    if (distance < (Math.PI * radius) / 2) {
      const angle = 0 + (distance / ((Math.PI * radius) / 2)) * (Math.PI / 2);
      return {
        x: wLine / 2 + Math.cos(angle) * radius,
        y: hLine / 2 + Math.sin(angle) * radius,
      };
    }
    distance -= (Math.PI * radius) / 2;

    // Top edge
    if (distance < wLine) {
      return { x: wLine / 2 - distance, y: height / 2 };
    }
    distance -= wLine;

    // Top-Left corner
    if (distance < (Math.PI * radius) / 2) {
      const angle = Math.PI / 2 + (distance / ((Math.PI * radius) / 2)) * (Math.PI / 2);
      return {
        x: -wLine / 2 + Math.cos(angle) * radius,
        y: hLine / 2 + Math.sin(angle) * radius,
      };
    }
    distance -= (Math.PI * radius) / 2;

    // Left edge
    if (distance < hLine) {
      return { x: -width / 2, y: hLine / 2 - distance };
    }
    distance -= hLine;

    // Bottom-Left corner
    if (distance < (Math.PI * radius) / 2) {
      const angle = Math.PI + (distance / ((Math.PI * radius) / 2)) * (Math.PI / 2);
      return {
        x: -wLine / 2 + Math.cos(angle) * radius,
        y: -hLine / 2 + Math.sin(angle) * radius,
      };
    }

    return { x: 0, y: -height / 2 }; // Fallback
  };

  const [positions, colors, initialData] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const initialData = [];

    const color1 = new THREE.Color("#e63946"); // Fire Red
    const color2 = new THREE.Color("#ff4d4d"); // Intense Red
    const color3 = new THREE.Color("#ff6b6b"); // Bright Red

    for (let i = 0; i < count; i++) {
      const t = Math.random(); // Position along the path
      const point = getPointOnRect(t);

      // Pre-calculate spread offsets (Static noise)
      // This ensures particles have volume but don't jitter every frame
      const spread = 0.08;
      const offsetX = (Math.random() - 0.5) * spread;
      const offsetY = (Math.random() - 0.5) * spread;
      const offsetZ = (Math.random() - 0.5) * spread;

      const x = point.x + offsetX;
      const y = point.y + offsetY;
      const z = offsetZ;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Speed varies slightly - Reduced for slower movement
      const speed = (Math.random() * 0.5 + 0.5) * 0.0005;

      // Explosion direction (random outward vector)
      const explodeDir = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2
      ).normalize();

      initialData.push({ t, speed, offsetX, offsetY, offsetZ, explodeDir });

      // Color logic - Balanced Mix (33% each)
      const r = Math.random();
      let c = color1;
      if (r < 0.33) c = color1;
      else if (r < 0.66) c = color2;
      else c = color3;

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return [positions, colors, initialData];
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const positions = mesh.current.geometry.attributes.position.array as Float32Array;
    const mouseX = state.mouse.x;
    const mouseY = state.mouse.y;

    // Animation Cycle Configuration
    const cycleDuration = 12; // Total cycle length in seconds
    const explodeStart = 6; // Start exploding at 6s
    const reformStart = 9; // Start reforming at 9s

    const cycleTime = time % cycleDuration;

    let explosionFactor = 0;

    if (cycleTime > explodeStart && cycleTime < reformStart) {
      // Exploding phase (0 -> 1)
      const phaseProgress = (cycleTime - explodeStart) / (reformStart - explodeStart);
      // Ease out cubic
      explosionFactor = 1 - Math.pow(1 - phaseProgress, 3);
    } else if (cycleTime >= reformStart) {
      // Reforming phase (1 -> 0)
      const phaseProgress = (cycleTime - reformStart) / (cycleDuration - reformStart);
      // Ease in cubic
      explosionFactor = 1 - phaseProgress;
      explosionFactor = Math.pow(explosionFactor, 3);
    }

    for (let i = 0; i < count; i++) {
      const data = initialData[i];

      // Move along the path (always happening)
      data.t += data.speed;
      if (data.t > 1) data.t -= 1;

      const point = getPointOnRect(data.t);

      // Base position: Point on curve + Static Offset
      // No Math.random() here means no jitter!
      let x = point.x + data.offsetX;
      let y = point.y + data.offsetY;
      let z = data.offsetZ;

      // Apply explosion
      if (explosionFactor > 0.01) {
        // Explode outwards based on factor
        const explodeDist = 5 * explosionFactor;
        x += data.explodeDir.x * explodeDist;
        y += data.explodeDir.y * explodeDist;
        z += data.explodeDir.z * explodeDist;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    mesh.current.geometry.attributes.position.needsUpdate = true;

    // Mouse Interaction (Tilt) - Gentle
    const targetX = Math.PI / 6 + mouseY * 0.1;
    const targetY = -Math.PI / 6 + mouseX * 0.1; // Adjusted base rotation for right-side view

    mesh.current.rotation.x += (targetX - mesh.current.rotation.x) * 0.05;
    mesh.current.rotation.y += (targetY - mesh.current.rotation.y) * 0.05;
  });

  // Position: center on mobile, right on desktop
  const positionX = isMobile ? 0 : 2.5;
  const positionY = isMobile ? 0.5 : 0;

  return (
    <group position={[positionX, positionY, 0]}>
      <Points
        ref={mesh}
        positions={positions}
        colors={colors}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          vertexColors
          size={isMobile ? 0.04 : 0.05}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function BackgroundStars({ count = 4000, isMobile = false }) {
  const mesh = useRef<THREE.Points>(null!);

  const [positions, colors, initialData] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const initialData = [];

    const color1 = new THREE.Color("#e63946"); // Fire Red
    const color2 = new THREE.Color("#ff4d4d"); // Intense Red
    const color3 = new THREE.Color("#ff6b6b"); // Bright Red

    for (let i = 0; i < count; i++) {
      // Vortex distribution
      // Distribute stars in a large disk/spiral shape
      const radius = Math.random() * 25 + 5; // 5 to 30 radius
      const angle = Math.random() * Math.PI * 2;
      const yOffset = (Math.random() - 0.5) * 15; // Vertical spread

      const x = Math.cos(angle) * radius;
      const y = yOffset;
      const z = Math.sin(angle) * radius - 10; // Push back slightly

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Store initial angle and radius for animation
      initialData.push({
        angle,
        radius,
        y: yOffset,
        speed: (Math.random() * 0.5 + 0.5) * 0.02, // Reduced speed
      });

      // Color logic - Balanced Mix (33% each)
      const r = Math.random();
      let c = color1;
      if (r < 0.33) c = color1;
      else if (r < 0.66) c = color2;
      else c = color3;

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return [positions, colors, initialData];
  }, [count]);

  useFrame((state) => {
    const positions = mesh.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const data = initialData[i];

      // Rotate around the center (Vortex motion)
      // Speed increases slightly as radius decreases (optional, but keeps it simple here)
      data.angle += data.speed * 0.2; // Reduced multiplier for slower motion

      const x = Math.cos(data.angle) * data.radius;
      const z = Math.sin(data.angle) * data.radius - 10; // Keep the Z offset

      positions[i * 3] = x;
      positions[i * 3 + 1] = data.y; // Keep Y relatively stable or oscillate
      positions[i * 3 + 2] = z;
    }

    mesh.current.geometry.attributes.position.needsUpdate = true;

    // Slowly rotate the whole system for extra dynamism
    mesh.current.rotation.z = state.clock.getElapsedTime() * 0.02; // Slower global rotation
  });

  return (
    <Points
      ref={mesh}
      positions={positions}
      colors={colors}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        vertexColors
        size={isMobile ? 0.05 : 0.1}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={isMobile ? 0.8 : 0.7}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function ResponsiveCamera({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();

  useEffect(() => {
    if (isMobile) {
      camera.position.set(0, 0, 8);
    } else {
      camera.position.set(0, 0, 6);
    }
    camera.updateProjectionMatrix();
  }, [camera, isMobile]);

  return null;
}

export function ThreeHero() {
  const isMobile = useIsMobile();

  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: isMobile ? 60 : 50 }}>
        <ResponsiveCamera isMobile={isMobile} />
        <ambientLight intensity={1} />

        {/* Particle Phone Frame */}
        <PhoneFrameParticles count={isMobile ? 1000 : 1500} isMobile={isMobile} />

        {/* Sparse Background Stars with Brand Colors */}
        <BackgroundStars count={isMobile ? 2000 : 4000} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
