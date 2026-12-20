
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Candle({
  position,
  extinguished,
}: {
  position: [number, number, number];
  extinguished: boolean;
}) {
  const flame = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const flameVisible = !extinguished;

  useFrame(({ clock }, delta) => {
  const t = clock.elapsedTime;

  if (flame.current && flameVisible) {
    flame.current.scale.x = 0.85 + Math.sin(t * 12) * 0.1;
    flame.current.scale.y = 1 + Math.sin(t * 9) * 0.12;
    flame.current.rotation.z = Math.sin(t * 7) * 0.08;
  }

  if (light.current) {
    light.current.intensity = extinguished
      ? THREE.MathUtils.damp(light.current.intensity, 0, 5, delta)
      : 2.5 + Math.sin(t * 10) * 0.4;
  }
});

  return (
    <group position={position}>
      {/* Candle body */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.6, 32]} />
        <meshStandardMaterial color="#eee0c8" roughness={0.3} />
      </mesh>

      {/* Wick */}
      <mesh position={[0, 0.63, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.08, 8]} />
        <meshBasicMaterial color="#241a15" />
      </mesh>

      {/* Outer flame */}
      {flameVisible && (
        <mesh ref={flame} position={[0, 0.76, 0]}>
          <coneGeometry args={[0.065, 0.2, 24]} />
          <meshBasicMaterial
            color="#ff9d32"
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Inner flame */}
      {flameVisible && (
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial
            color="#fff1a6"
            toneMapped={false}
          />
        </mesh>
      )}

      <pointLight
        ref={light}
        position={[0, 0.8, 0]}
        color="#ffad42"
        intensity={2.5}
        distance={3}
      />
    </group>
  );
}

function GoldenParticles({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => {
        const angle = i * 2.39996;
        const radius = 0.4 + (i % 7) * 0.12;

        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          z: Math.sin(angle * 2) * 0.5,
          speed: 0.6 + (i % 5) * 0.2,
          size: 0.018 + (i % 3) * 0.009,
        };
      }),
    []
  );

  const startTime = useRef(0);
  const previousActive = useRef(false);

  useFrame(({ clock }) => {
    if (!group.current) return;

    if (active && !previousActive.current) {
      startTime.current = clock.elapsedTime;
    }

    previousActive.current = active;

    if (!active) {
      group.current.visible = false;
      return;
    }

    group.current.visible = true;

    const elapsed = clock.elapsedTime - startTime.current;

    group.current.children.forEach((child, i) => {
      const particle = particles[i];
      if (!particle) return;

      const progress = Math.min(elapsed * particle.speed, 1.8);

      child.position.set(
        particle.x * progress,
        particle.y * progress + progress * 0.35,
        particle.z * progress
      );

      child.scale.setScalar(
        Math.max(0, particle.size * (1 - progress / 1.8))
      );
    });

    if (elapsed > 2.2) {
      group.current.visible = false;
    }
  });

  return (
    <group ref={group} position={[0, 0.8, 0]} visible={false}>
      {particles.map((particle, i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#fff0b0" : "#d6ad62"}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function CakeModel({
  extinguished,
}: {
  extinguished: boolean;
}) {
  const pearls = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;

    return {
      position: [
        Math.cos(angle) * 1.12,
        0.65,
        Math.sin(angle) * 1.12,
      ] as [number, number, number],
    };
  });

  const creamDecorations = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;

    return {
      position: [
        Math.cos(angle) * 1.05,
        1.55,
        Math.sin(angle) * 1.05,
      ] as [number, number, number],
    };
  });

  const chocolateDrips = Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2;
    const length = 0.2 + (i % 3) * 0.1;

    return {
      position: [
        Math.cos(angle) * 1.095,
        1.38 - length / 2,
        Math.sin(angle) * 1.095,
      ] as [number, number, number],
      length,
    };
  });

  return (
    <Float speed={1.1} rotationIntensity={0.06} floatIntensity={0.12}>
      <group position={[0, -0.7, 0]}>
        {/* Cake plate */}
        <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.35, 1.35, 0.3, 96]} />
          <meshStandardMaterial
            color="#79502e"
            metalness={0.3}
            roughness={0.3}
          />
        </mesh>

        {/* Chocolate sponge */}
        <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.1, 1.1, 1.3, 96]} />
          <meshStandardMaterial
            color="#38170f"
            roughness={0.22}
          />
        </mesh>

        {/* Chocolate ganache */}
        <mesh position={[0, 1.46, 0]}>
          <cylinderGeometry args={[1.13, 1.13, 0.09, 96]} />
          <meshStandardMaterial
            color="#54251a"
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 1.42, 0]}>
          <torusGeometry args={[1.09, 0.055, 16, 96]} />
          <meshStandardMaterial color="#54251a" roughness={0.2} />
        </mesh>

        {/* Chocolate drips */}
        {chocolateDrips.map((drip, i) => (
          <mesh
            key={`drip-${i}`}
            position={drip.position}
            scale={[0.065, drip.length / 0.2, 0.065]}
          >
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial
              color="#4b1d14"
              roughness={0.18}
            />
          </mesh>
        ))}

        {/* Buttercream */}
        <mesh position={[0, 1.53, 0]}>
          <cylinderGeometry args={[0.94, 0.94, 0.08, 96]} />
          <meshStandardMaterial
            color="#f2dfc1"
            roughness={0.32}
          />
        </mesh>

        {creamDecorations.map((item, i) => (
          <mesh
            key={`cream-${i}`}
            position={item.position}
            scale={[0.12, 0.09, 0.12]}
          >
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial
              color="#fff0d9"
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Gold pearls */}
        {pearls.map((item, i) => (
          <mesh key={`pearl-${i}`} position={item.position}>
            <sphereGeometry args={[0.045, 20, 20]} />
            <meshStandardMaterial
              color="#d6ad62"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Candles */}
        <Candle
          position={[-0.42, 1.57, 0]}
          extinguished={extinguished}
        />
        <Candle
          position={[0, 1.57, 0]}
          extinguished={extinguished}
        />
        <Candle
          position={[0.42, 1.57, 0]}
          extinguished={extinguished}
        />
      </group>
    </Float>
  );
}

export default function Cake3D({
  extinguished = false,
}: {
  extinguished?: boolean;
}) {
  return (
    <div className="h-[480px] w-full md:h-[600px]">
      <Canvas
        camera={{ position: [0, 2.4, 5.8], fov: 38 }}
        shadows
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#09090b"]} />

        <ambientLight intensity={0.65} />

        <spotLight
          position={[4, 7, 5]}
          intensity={3}
          angle={0.45}
          penumbra={1}
          castShadow
          color="#fff0d5"
        />

        <pointLight
          position={[-4, 2, -3]}
          intensity={1.8}
          color="#c6a46a"
        />

        <CakeModel extinguished={extinguished} />

        <GoldenParticles active={extinguished} />

        <ContactShadows
          position={[0, -0.76, 0]}
          opacity={0.5}
          scale={5}
          blur={2.5}
          far={3}
        />
      </Canvas>
    </div>
  );
}
