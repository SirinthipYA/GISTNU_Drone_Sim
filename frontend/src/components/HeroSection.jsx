import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function DroneModel({ scale = 1 }) {
  const { scene } = useGLTF("/models/drone.glb");
  return <primitive object={scene} scale={scale} position={[0, 0, 0]} />;
}
useGLTF.preload("/models/drone.glb");

export default function HeroSection() {
  const handleScrollToAbout = () => {
    const section = document.getElementById("about-platform");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        window.scrollBy(0, -20);
      }, 300);
    }
  };

  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-start bg-[#d0f0fd] pt-[30px] pb-24">
      <div className="w-full max-w-5xl h-[700px] -mt-35">
        <Suspense fallback={<div className="text-center text-black">กำลังโหลดโมเดล...</div>}>
          <Canvas
            camera={{ position: [0, 10, 20], fov: 85 }}
            gl={{ alpha: true }}
            style={{ background: "transparent", width: "100%", height: "100%" }}
          >
            <ambientLight intensity={1} />
            <directionalLight position={[8, 8, 0]} intensity={1.5} />
            <DroneModel scale={3} />
            <OrbitControls autoRotate autoRotateSpeed={0.8} enablePan={false} />
          </Canvas>
        </Suspense>
      </div>

      <div
        onClick={handleScrollToAbout}
        className="mt-8 flex flex-col items-center group cursor-pointer"
      >
        <span className="text-lg font-medium text-gray-700 group-hover:text-orange-600 transition">
          เลื่อนลงไปดูเพิ่มเติม
        </span>
        <svg
          className="mt-2 w-6 h-6 text-orange-500 group-hover:text-orange-600 animate-bounce transition"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
