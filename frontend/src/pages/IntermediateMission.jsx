import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { Activity, Orbit, Square, Plus } from "lucide-react";

export default function IntermediateMission() {
  const navigate = useNavigate();

  const missions = [
    {
    id: 1,
    title: "ภารกิจบินสี่เหลี่ยมคางหมู",
    description: "ลองบินเป็นรูปสี่เหลี่ยมคางหมู ฝึกสมาธิและความแม่นยำ!",
    icon: <Square className="w-14 h-14 text-purple-500" />,
    path: "/mission-trapezoid", 
  },
    {
      id: 2,
      title: "ภารกิจบินซิกแซก",
      description: "ฝึกการควบคุมที่พลิกแพลง ด้วยการบินซิกแซก!",
      icon: <Activity className="w-14 h-14 text-pink-500" />,
      path: "/mission-zigzag",
    },
    {
      id: 3,
      title: "ภารกิจบินรูปกากบาท",
      description: "ท้าทายขึ้น! บินเป็นรูปกากบาท ✖️",
      icon: <Plus className="w-14 h-14 text-red-500" />, 
      path: "/mission-cross",
    },
    {
      id: 4,
      title: "ภารกิจบินวงกลม",
      description: "ฝึกการควบคุมการหมุนและการโค้งอย่างนุ่มนวล!",
      icon: <Orbit className="w-14 h-14 text-blue-500" />,
      path: "/mission-circle",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-white flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {missions.map((mission) => (
          <motion.div
            key={mission.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer flex flex-col items-center text-center transition-all"
            onClick={() => navigate(mission.path)}
          >
            <div className="mb-4">{mission.icon}</div>
            <h2 className="text-xl font-bold mb-2">{mission.title}</h2>
            <p className="text-gray-600">{mission.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
