import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const drones = [
  {
    id: 1,
    name: "โดรนรุ่นเริ่มต้น",
    description: "ควบคุมง่าย เหมาะกับมือใหม่ฝึกบิน ภารกิจง่าย",
    image: "https://cdn-icons-png.flaticon.com/128/2738/2738953.png",
    path: "/beginner",
  },
  {
    id: 2,
    name: "โดรนรุ่นกลาง",
    description: "ฟีเจอร์เยอะขึ้น เหมาะกับผู้ฝึกขั้นกลาง ภารกิจกลาง",
    image: "https://cdn-icons-png.flaticon.com/128/3211/3211277.png",
    path: "/intermediate", // ✅ ไปหน้า intermediate
  },
  {
    id: 3,
    name: "โดรนรุ่นโปร",
    description: "แม่นยำสูงสำหรับผู้ชำนาญ ภารกิจยาก",
    image: "https://cdn-icons-png.flaticon.com/128/2738/2738988.png",
    path: "/pro",
  },
];

export default function Practice2() {
  const [selectedDrone, setSelectedDrone] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSelect = (drone) => setSelectedDrone(drone);

  const handleConfirm = () => {
    if (!selectedDrone) {
      setShowModal(true);
      return;
    }
    navigate(selectedDrone.path, { state: { drone: selectedDrone } });
  };

  return (
    <div className="min-h-screen bg-[#d0f0fd] flex flex-col items-center justify-center px-6 py-12 font-kanit">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-5xl font-extrabold text-sky-800 mb-12 drop-shadow-2xl text-center"
      >
        🚁 เลือกโดรนที่ใช่ ก่อนเริ่มบิน!
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 w-full max-w-6xl">
        {drones.map((drone) => (
          <motion.div
            key={drone.id}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.97 }}
            className={`rounded-4xl p-10 cursor-pointer transition-all border-8 shadow-2xl ${
              selectedDrone?.id === drone.id
                ? "border-sky-500 bg-gradient-to-br from-blue-50 to-sky-100 shadow-3xl"
                : "border-transparent bg-white hover:shadow-3xl"
            }`}
            onClick={() => handleSelect(drone)}
          >
            <div className="flex flex-col items-center">
              <motion.img
                src={drone.image}
                alt={drone.name}
                className="w-36 h-36 mb-6"
                animate={{
                  y: selectedDrone?.id === drone.id ? [0, -10, 0] : 0,
                  rotate: selectedDrone?.id === drone.id ? [0, 5, -5, 0] : 0,
                }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <h3 className="text-3xl md:text-4xl font-extrabold text-sky-700 mb-4">
                {drone.name}
              </h3>
              <p className="text-gray-700 text-center text-lg md:text-xl">
                {drone.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.15, rotate: [0, 5, -5, 0] }}
        whileTap={{ scale: 0.95 }}
        onClick={handleConfirm}
        className="mt-16 px-12 py-6 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500 text-white text-2xl font-extrabold rounded-full shadow-2xl hover:shadow-4xl transition-all animate-pulse"
      >
        🚀 เริ่มบินโดรน!
      </motion.button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-8 shadow-4xl text-center max-w-md"
          >
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              ⚠️ ยังไม่ได้เลือกโดรน
            </h2>
            <p className="text-gray-700 mb-6">กรุณาเลือกโดรนก่อนเริ่มบินครับ</p>
            <button
              onClick={() => setShowModal(false)}
              className="px-6 py-3 bg-sky-500 text-white font-bold rounded-full shadow-lg hover:bg-sky-600 transition-all"
            >
              ตกลง
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
