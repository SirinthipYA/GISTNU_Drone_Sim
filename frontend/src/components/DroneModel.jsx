import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

// ✅ โหลดล่วงหน้าโมเดล GLB (ต้องอยู่ใน public/models/drone.glb)
useGLTF.preload("/models/drone.glb");

// ✅ Component สำหรับโมเดลโดรน
function Drone() {
  const { scene } = useGLTF("/models/drone.glb");
  console.log("✅ Drone model loaded:", scene);

  return (
    <primitive
      object={scene}
      scale={2} // 🔁 ขยายโมเดลให้เห็นชัดขึ้น
      position={[0, 0, 0]} // 🔁 ย้ายมาอยู่ตรงกลาง
    />
  );
}

// ✅ Component หลัก
export default function DroneModel() {
  return (
    <div className="w-full h-[800px] pt-[100px] relative z-10">
      <Suspense fallback={<div className="text-center text-white">🚁 Loading Drone...</div>}>
        <Canvas
          camera={{ position: [0, 2, 5], fov: 45 }}
          gl={{ alpha: true }}
          style={{ background: "transparent" }}
        >
          {/* 🔆 แสงพื้นฐาน */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          {/* 🌎 Environment เพิ่มความสวยงามและแสง */}
          <Environment preset="sunset" />

          {/* 🚁 โมเดลโดรน */}
          <Drone />

          {/* 🎮 ควบคุมกล้อง */}
          <OrbitControls autoRotate autoRotateSpeed={0.8} enablePan={false} />
        </Canvas>
      </Suspense>
    </div>
  );
}
