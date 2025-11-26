import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Book } from "lucide-react";


const classrooms = [
  {
    id: 1,
    title: "ห้องเรียนพื้นฐาน",
    description: "เริ่มต้นเรียนรู้การบินโดรน สนุก เข้าใจง่าย",
    path: "/classroom1",
  },
  {
    id: 2,
    title: "ห้องเรียนภารกิจ",
    description: "ท้าทายด้วยภารกิจและการฝึกขั้นสูงขึ้น",
    path: "/classroom2",
  },
];

export default function GuideAndClassroom() {
  const [selectedClassroom, setSelectedClassroom] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSelect = (room) => setSelectedClassroom(room);

  const handleConfirm = () => {
    if (!selectedClassroom) {
      setShowModal(true);
      return;
    }
    navigate(selectedClassroom.path, { state: { classroom: selectedClassroom } });
  };

  return (
    <div className="min-h-screen bg-[#d0f0fd] flex flex-col items-center font-kanit">
      
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-5xl font-extrabold text-sky-800 mb-12 drop-shadow-2xl text-center mt-70"
      >
        📚 เลือกห้องเรียนโดรนของคุณ
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 w-full max-w-4xl px-6">
        {classrooms.map((room) => (
          <motion.div
            key={room.id}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.97 }}
            className={`rounded-3xl p-10 cursor-pointer transition-all border-8 shadow-2xl ${
              selectedClassroom?.id === room.id
                ? "border-sky-500 bg-gradient-to-br from-blue-50 to-sky-100 shadow-3xl"
                : "border-transparent bg-white hover:shadow-3xl"
            }`}
            onClick={() => handleSelect(room)}
          >
            <div className="flex flex-col items-center">
              <Book
                size={96}
                className={`mb-6 ${
                  selectedClassroom?.id === room.id ? "text-sky-600" : "text-gray-500"
                }`}
              />
              <h3 className="text-2xl md:text-3xl font-extrabold text-sky-700 mb-4">
                {room.title}
              </h3>
              <p className="text-gray-700 text-center text-lg md:text-xl">
                {room.description}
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
        🚀 เริ่มเรียนรู้!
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
              ⚠️ ยังไม่ได้เลือกห้องเรียน
            </h2>
            <p className="text-gray-700 mb-6">กรุณาเลือกห้องเรียนก่อนเริ่มครับ</p>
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
