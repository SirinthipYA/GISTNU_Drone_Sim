import React from "react";
import { FaRocket, FaLaptop, FaQuestionCircle, FaGamepad } from "react-icons/fa";
import Footer from "../components/Footer";

export default function FaqAbout() {
  const faqs = [
    {
      question: "Drone Simulator คืออะไร?",
      answer:
        "โปรแกรมจำลองการบินโดรน สำหรับเด็ก ๆ ฝึกบินโดรนได้ปลอดภัย สนุก และเรียนรู้ได้ง่าย โดยไม่ต้องใช้โดรนจริง",
      icon: <FaRocket className="text-orange-400 w-6 h-6" />,
    },
    {
      question: "ทำไมต้องใช้ Drone Simulator?",
      answer:
        "โดรนจริงราคาแพงและเสี่ยงเกิดอุบัติเหตุ Simulator ช่วยให้เด็กเรียนรู้ทักษะการบินก่อนลงสนามจริง",
      icon: <FaLaptop className="text-green-400 w-6 h-6" />,
    },
    {
      question: "เด็ก ๆ ใช้งานได้ยากไหม?",
      answer:
        "ไม่เลย! หน้า UI สดใส มีไอคอนและภาพประกอบ ทำให้เข้าใจง่ายและสนุกกับการเรียนรู้",
      icon: <FaQuestionCircle className="text-blue-400 w-6 h-6" />,
    },
    {
      question: "ต้องมีอุปกรณ์อะไรบ้าง?",
      answer:
        "แค่คอมพิวเตอร์หรือแท็บเล็ต มีเมาส์หรือจอยสติ๊กก็สามารถฝึกบินได้แล้ว",
      icon: <FaGamepad className="text-purple-400 w-6 h-6" />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[white] font-kanit">

    
      <div className="flex-1 py-20 px-6 md:px-12">

        <h1 className="text-5xl md:text-6xl font-extrabold text-center text-blue-700 mb-16">
          ❓ FAQ & เกี่ยวกับ Drone Simulator
        </h1>

        <div className="max-w-3xl mx-auto space-y-8">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <summary className="flex items-center gap-4 text-xl font-semibold text-blue-800 group-open:text-orange-500 cursor-pointer">
                <span className="text-2xl">{faq.icon}</span>
                {faq.question}
              </summary>
              <p className="mt-4 text-blue-700 text-base leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        
        <div className="mt-20 text-center bg-white/90 backdrop-blur-sm p-12 rounded-3xl shadow-inner">
          <p className="text-3xl md:text-4xl font-bold text-blue-800">
            ลองเล่น <span className="text-orange-500">Drone Simulator</span> กันเถอะ!
          </p>
          <p className="mt-4 text-lg md:text-xl text-blue-600">
            สนุก ปลอดภัย และเรียนรู้ได้ง่าย เหมาะสำหรับทุกวัย
          </p>
        </div>

      </div>

      
      <Footer />
    </div>
  );
}
