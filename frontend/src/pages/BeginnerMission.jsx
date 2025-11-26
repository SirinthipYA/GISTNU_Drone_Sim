import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Square, Triangle } from "lucide-react";

export default function BeginnerMission() {
  const navigate = useNavigate();

  const missions = [
    {
      id: 1,
      title: "ภารกิจบินสี่เหลี่ยม",
      description: "ฝึกบินโดรนเป็นรูปสี่เหลี่ยม สนุกและท้าทาย!",
      icon: <Square className="w-14 h-14 text-blue-500" />,
      path: "/mission-square",
    },
    {
      id: 2,
      title: "ภารกิจบินสามเหลี่ยม",
      description: "ลองฝึกบินโดรนเป็นรูปสามเหลี่ยมดูสิ!",
      icon: <Triangle className="w-14 h-14 text-green-500" />,
      path: "/mission-triangle",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {missions.map((mission) => (
          <motion.div
            key={mission.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer flex flex-col items-center text-center"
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
