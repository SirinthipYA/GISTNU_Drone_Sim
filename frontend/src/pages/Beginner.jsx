import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Beginner() {
  const location = useLocation();
  const navigate = useNavigate();

  const drone = location.state?.drone || {
    name: "โดรนรุ่นเริ่มต้น",
    image: "https://cdn-icons-png.flaticon.com/128/2738/2738953.png",
  };

  return (
    <div className="min-h-screen bg-[#d0f0fd] flex flex-col items-center pt-24 px-6 font-kanit relative overflow-hidden">

      {/* กลับ */}
      <button
        className="absolute top-8 left-8 flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-xl transform hover:scale-105 transition duration-300 text-lg"
        onClick={() => navigate(-1)}
      >
        ⬅ กลับ
      </button>

      {/* ชื่อโดรน */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-blue-700 drop-shadow-lg mb-10 text-center animate-fade-down">
        {drone.name}
      </h1>

      {/* ภาพโดรน */}
      <div className="relative w-56 h-56 mb-12 animate-float">
        <img
          src={drone.image}
          alt={drone.name}
          className="w-full h-full object-contain"
        />
        <div className="absolute -top-6 -left-10 w-20 h-20 bg-white rounded-full opacity-40 animate-pulse-slow"></div>
        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white rounded-full opacity-30 animate-pulse-slow delay-1000"></div>
      </div>

      {/* ข้อความแนะนำ */}
      <p className="text-xl text-blue-600 font-semibold mb-14 text-center max-w-2xl drop-shadow-sm animate-fade-up">
        เลือกโหมดการบินที่คุณชอบ แล้วออกไปสนุกกับโดรนของคุณกันเลย! 🚀
      </p>

      {/* โหมดการบิน */}
      <div className="flex flex-col md:flex-row gap-12 w-full max-w-6xl justify-center">

        {/* การ์ดภารกิจ */}
        <div
          onClick={() => navigate("/beginner-mission")}
          className="flex-1 bg-white cursor-pointer rounded-3xl shadow-xl p-14 flex flex-col items-center justify-center transform hover:scale-105 hover:shadow-2xl transition duration-300 group"
        >
          <span className="text-8xl mb-6 group-hover:animate-bounce">🎯</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 drop-shadow-md text-center">
            บินตามภารกิจ
          </h2>
          <p className="text-blue-700 text-center text-lg md:text-xl max-w-xs">
            ทำภารกิจฝึกบินสุดมันส์ สนุกพร้อมฝึกความแม่นยำ
          </p>
        </div>

        {/* การ์ดอิสระ */}
        <div
          onClick={() => navigate("/free-fly")}
          className="flex-1 bg-white cursor-pointer rounded-3xl shadow-xl p-14 flex flex-col items-center justify-center transform hover:scale-105 hover:shadow-2xl transition duration-300 group"
        >
          <span className="text-8xl mb-6 group-hover:animate-bounce">🛫</span>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 drop-shadow-md text-center">
            บินอิสระ
          </h2>
          <p className="text-blue-700 text-center text-lg md:text-xl max-w-xs">
            ออกบินแบบอิสระ เพลิดเพลินไปกับการสำรวจท้องฟ้า
          </p>
        </div>
      </div>

      {/* animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-pulse-slow { animation: pulse-slow 3s infinite; }

        @keyframes fade-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-down { animation: fade-down 1s ease-out; }

        @keyframes fade-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fade-up 1s ease-out; }
      `}</style>
    </div>
  );
}
