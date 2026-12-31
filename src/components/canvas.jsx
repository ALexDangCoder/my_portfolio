// Procedural 3D scenes (no external models).
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Decal, Float, OrbitControls, PointMaterial, Points, RoundedBox, useGLTF, useTexture } from '@react-three/drei';
import heroScreen from '../assets/projects/xbit/xbit_1.webp';
import { technologies } from '../constants';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// OrbitControls sets touch-action:none on the canvas, which blocks page scroll on phones.
const isTouch = () => window.matchMedia('(pointer: coarse)').matches;

// Drag-to-rotate on desktop; plain auto-spin on touch so swipes scroll the page.
// speed = OrbitControls.autoRotateSpeed (one turn per 60s / speed).
const Spin = ({ speed, children }) => {
  const ref = useRef();
  const touch = isTouch();
  useFrame((_, delta) => {
    if (touch && !reduceMotion()) ref.current.rotation.y += delta * ((2 * Math.PI) / 60) * speed;
  });
  return (
    <>
      <group ref={ref}>{children}</group>
      {!touch && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reduceMotion()} autoRotateSpeed={speed}
          maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
      )}
    </>
  );
};

// ---------- Hero: floating phone showing a real app screen ----------
const Phone = () => {
  const screen = useTexture(heroScreen);
  screen.colorSpace = THREE.SRGBColorSpace;
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <group rotation={[0.1, -0.45, 0.05]}>
        <RoundedBox args={[2.3, 4.7, 0.25]} radius={0.28} smoothness={6}>
          <meshStandardMaterial color="#151030" metalness={0.7} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.13]}>
          <planeGeometry args={[2.08, 4.45]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
        {/* camera notch */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 2.05, 0.14]}>
          <capsuleGeometry args={[0.07, 0.4, 4, 12]} />
          <meshBasicMaterial color="#000" />
        </mesh>
      </group>
    </Float>
  );
};

export const PhoneCanvas = () => (
  <Canvas camera={{ position: [0, 0, window.innerWidth < 640 ? 11 : 8], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true }}>
    <ambientLight intensity={0.6} />
    <pointLight position={[4, 4, 4]} intensity={60} color="#915eff" />
    <pointLight position={[-4, -2, 3]} intensity={40} color="#00cea8" />
    <Suspense fallback={null}>
      <Spin speed={0.8}><Phone /></Spin>
    </Suspense>
  </Canvas>
);

// ---------- Tech balls: one canvas, many balls ----------
const labelTexture = (text) => {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#151030';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${text.length > 6 ? 46 : 58}px Poppins, sans-serif`;
  ctx.fillText(text, 128, 132);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Ball = ({ name, position, scale }) => {
  const tex = useMemo(() => labelTexture(name), [name]);
  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={1.5}>
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#ede9fe" polygonOffset polygonOffsetFactor={-5} flatShading />
        <Decal position={[0, 0, 1]} rotation={[2 * Math.PI, 0, 6.25]} scale={1.15} map={tex} />
      </mesh>
    </Float>
  );
};

const BallGrid = () => {
  const { viewport } = useThree();
  const cols = viewport.width > 14 ? 6 : viewport.width > 8 ? 4 : 3;
  const gap = Math.min(2.6, viewport.width / cols); // shrink to fit narrow screens
  const rows = Math.ceil(technologies.length / cols);
  return technologies.map((name, i) => {
    const x = ((i % cols) - (cols - 1) / 2) * gap;
    const y = ((rows - 1) / 2 - Math.floor(i / cols)) * gap;
    return <Ball key={name} name={name} position={[x, y, 0]} scale={0.85 * (gap / 2.6)} />;
  });
};

export const TechCanvas = () => (
  <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[0, 0, 5]} intensity={1.5} />
    <BallGrid />
  </Canvas>
);

// ---------- Contact: "Stylized planet" by cmzw, CC-BY-4.0 (credit in footer) ----------
const PLANET_URL = `${import.meta.env.BASE_URL}planet/scene.gltf`;

const Earth = () => {
  const earth = useGLTF(PLANET_URL);
  return <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />;
};

export const PlanetCanvas = () => (
  <Canvas camera={{ position: [-4, 3, 6], fov: 45, near: 0.1, far: 200 }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true }}>
    <Suspense fallback={null}>
      <Spin speed={2}><Earth /></Spin>
    </Suspense>
  </Canvas>
);

// ---------- Background stars ----------
const Stars = () => {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(5000 * 3);
    for (let i = 0; i < p.length; i += 3) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(1.2 * Math.cbrt(Math.random()));
      p.set([v.x, v.y, v.z], i);
    }
    return p;
  }, []);
  useFrame((_, delta) => {
    if (reduceMotion()) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#915eff" size={0.003} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => (
  <div className="absolute inset-0 -z-10 h-auto w-full">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Stars />
    </Canvas>
  </div>
);
