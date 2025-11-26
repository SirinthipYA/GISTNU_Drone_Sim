import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Navigation } from "lucide-react"; // ✅ เปลี่ยน Kite → Navigation

export default function ProMission() {
  const navigate = useNavigate();

  const missions = [
    {
      id: 1,
      title: "ภารกิจบินรูปดาว",
      description: "ฝึกการบินด้วยเส้นทางรูปดาว เพิ่มความแม่นยำและความท้าทาย!",
      icon: <Star className="w-14 h-14 text-yellow-500" />,
      path: "/mission-star",
    },
    {
      id: 2,
      title: "ภารกิจบินรูปว่าว",
      description: "ฝึกความคล่องตัว ด้วยการบินเป็นรูปว่าว สนุกและท้าทาย!",
      icon: <Navigation className="w-14 h-14 text-pink-500" />, // ✅ แทน Kite
      path: "/mission-kite",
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
