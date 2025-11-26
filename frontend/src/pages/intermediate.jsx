import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Intermediate() {
  const location = useLocation();
  const navigate = useNavigate();

  const drone = location.state?.drone || {
    name: "โดรนรุ่นกลาง",
    image: "https://cdn-icons-png.flaticon.com/128/2738/2738953.png",
  };

  return (
    <div className="relative min-h-screen bg-[#d0f0fd] flex flex-col items-center pt-24 px-6 font-kanit overflow-hidden">
      {/* Floating decorations */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-white/30 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-40 h-40 bg-white/20 rounded-full blur-2xl"
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-24 h-24 bg-white/25 rounded-full blur-2xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Back Button */}
      <button
        className="absolute top-8 left-8 flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-xl transform hover:scale-105 transition duration-300 text-lg"
        onClick={() => navigate(-1)}
      >
        ⬅ กลับ
      </button>

      {/* Drone Name */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold text-blue-700 drop-shadow-lg mb-10 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {drone.name}
      </motion.h1>

      {/* Drone Image */}
      <motion.div
        className="relative w-56 h-56 mb-12"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "loop" }}
      >
        <img
          src={drone.image}
          alt={drone.name}
          className="w-full h-full object-contain"
        />
        <motion.div
          className="absolute -top-6 -left-10 w-20 h-20 bg-white rounded-full opacity-40"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-8 -right-8 w-24 h-24 bg-white rounded-full opacity-30"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </motion.div>

      {/* Subtitle */}
      <motion.p
        className="text-xl text-blue-600 font-semibold mb-14 text-center max-w-2xl drop-shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        เลือกโหมดการบินที่คุณชอบ แล้วออกไปสนุกกับโดรนของคุณกันเลย! 🚀
      </motion.p>

      {/* Mode Cards */}
      <div className="flex flex-col md:flex-row gap-12 w-full max-w-6xl justify-center">
        {/* Mission Card */}
        <motion.div
          onClick={() => navigate("/intermediate-mission")}
          className="flex-1 bg-white cursor-pointer rounded-3xl shadow-xl p-14 flex flex-col items-center justify-center transform hover:scale-105 hover:shadow-2xl transition duration-300 group"
          whileHover={{ y: -5, scale: 1.08 }}
        >
          <motion.span
            className="text-8xl mb-6"
            animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🎯
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 drop-shadow-md text-center">
            บินตามภารกิจ
          </h2>
          <p className="text-blue-700 text-center text-lg md:text-xl max-w-xs">
            ทำภารกิจฝึกบินสุดมันส์ สนุกพร้อมฝึกความแม่นยำ
          </p>
        </motion.div>

        {/* Free Flight Card */}
        <motion.div
          onClick={() => navigate("/free-fly")}
          className="flex-1 bg-white cursor-pointer rounded-3xl shadow-xl p-14 flex flex-col items-center justify-center transform hover:scale-105 hover:shadow-2xl transition duration-300 group"
          whileHover={{ y: -5, scale: 1.08 }}
        >
          <motion.span
            className="text-8xl mb-6"
            animate={{ y: [0, -15, 0], rotate: [0, 15, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🛸
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 drop-shadow-md text-center">
            บินอิสระ
          </h2>
          <p className="text-blue-700 text-center text-lg md:text-xl max-w-xs">
            ออกบินแบบอิสระ เพลิดเพลินไปกับการสำรวจท้องฟ้า
          </p>
        </motion.div>
      </div>
    </div>
  );
}
