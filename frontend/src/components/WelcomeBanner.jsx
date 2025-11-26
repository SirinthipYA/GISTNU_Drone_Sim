import React from "react";

export default function WelcomeBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800 py-12 shadow-lg rounded-b-3xl">

      {/* ลูกเล่นวงกลมฟุ้ง ๆ */}
      <div className="absolute top-6 left-1/4 w-14 h-14 bg-gray-400 opacity-30 rounded-full animate-bubble-slow blur-xl"></div>
      <div className="absolute top-16 right-1/3 w-10 h-10 bg-gray-500 opacity-20 rounded-full animate-bubble-fast blur-lg"></div>
      <div className="absolute bottom-10 left-10 w-20 h-20 bg-gray-600 opacity-15 rounded-full animate-bubble-slow blur-2xl"></div>
      <div className="absolute bottom-6 right-20 w-14 h-14 bg-gray-700 opacity-25 rounded-full animate-bubble-fast blur-xl"></div>

      {/* เนื้อหา */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-kanit text-white drop-shadow-lg">
          ยินดีต้อนรับสู่{" "}
          <span className="underline decoration-gray-300 decoration-4">
            สื่อการเรียนรู้โดรนซิม
          </span>
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-white font-kanit drop-shadow-md leading-relaxed">
          สนุกกับการฝึกบินโดรนแบบจำลอง <br />
          เล่นง่าย เข้าใจไว ปลอดภัยสำหรับเด็ก
        </p>
      </div>

      {/* CSS Animation Inline สำหรับลูกเล่น */}
      <style>{`
        @keyframes bubbleSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bubbleFast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bubble-slow {
          animation: bubbleSlow 6s ease-in-out infinite;
        }
        .animate-bubble-fast {
          animation: bubbleFast 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
