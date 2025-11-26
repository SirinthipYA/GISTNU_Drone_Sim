import React, { useState } from "react";
import { motion } from "framer-motion";


import flyback from "../assets/images/flyback.PNG";
import flydown from "../assets/images/flydown.PNG";
import flyforward from "../assets/images/flyforward.PNG";
import flyleft from "../assets/images/flyleft.PNG";
import flyright from "../assets/images/flyright.PNG";
import flyup from "../assets/images/flyup.PNG";
import land from "../assets/images/land.PNG";
import roop from "../assets/images/roop.PNG";
import take from "../assets/images/take.PNG";
import yewleft from "../assets/images/yewleft.PNG";
import yewright from "../assets/images/yewright.PNG";

const droneVideoURL = "https://www.w3schools.com/html/mov_bbb.mp4"; 


const lesson1Slides = [
  { id: 1, image: take, caption: "บินขึ้น (Take Off)" },
  { id: 2, image: land, caption: "ลงจอด (Landing)" },
  { id: 3, image: flyup, caption: "บินขึ้นสูง (Fly Up)" },
  { id: 4, image: flydown, caption: "บินลงต่ำ (Fly Down)" },
  { id: 5, image: flyforward, caption: "บินไปข้างหน้า (Fly Forward)" },
  { id: 6, image: flyback, caption: "บินถอยหลัง (Fly Backward)" },
  { id: 7, image: flyleft, caption: "บินไปทางซ้าย (Fly Left)" },
  { id: 8, image: flyright, caption: "บินไปทางขวา (Fly Right)" },
  { id: 9, image: yewleft, caption: "หมุนซ้าย (Yaw Left)" },
  { id: 10, image: yewright, caption: "หมุนขวา (Yaw Right)" },
  { id: 11, image: roop, caption: "ตีลังกา (Flip / Loop)" },
];


const lessons = [
  { id: 1, title: "บทเรียนที่ 1", description: "การใช้คำสั่งการบิน", slides: lesson1Slides },
  { id: 2, title: "บทเรียนย่อย 2", description: "ความรู้เกี่ยวกับ Drone Simulator ", content: true },
  { id: 3, title: "บทเรียนย่อย 3", description: "วีดีโอตัวอย่างสอนการบิน", video: droneVideoURL },
];

export default function Classroom1() {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const handleNext = () =>
    selectedLesson?.slides &&
    slideIndex < selectedLesson.slides.length - 1 &&
    setSlideIndex(slideIndex + 1);

  const handlePrev = () =>
    selectedLesson?.slides &&
    slideIndex > 0 &&
    setSlideIndex(slideIndex - 1);

  return (
    <div className="min-h-screen bg-[#d0f0fd] flex flex-col font-kanit">
     
      <div className="px-6 py-30 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-4xl md:text-6xl font-extrabold text-sky-800 mb-12"
        >
          📘 บทเรียนพื้นฐานการบิน Drone SImulator
        </motion.h1>
      </div>

     
      <div className="px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {lessons.map((lesson) => (
            <motion.div
              key={lesson.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedLesson(lesson);
                setSlideIndex(0);
              }}
              className={`p-8 rounded-3xl shadow-lg cursor-pointer transition-all text-center bg-white ${
                selectedLesson?.id === lesson.id ? "border-4 border-sky-500" : "hover:shadow-2xl"
              }`}
            >
              <h2 className="text-2xl md:text-3xl font-extrabold text-sky-700 mb-3">{lesson.title}</h2>
              <p className="text-gray-600 text-base md:text-lg">{lesson.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

   
      {selectedLesson &&
        (selectedLesson.slides ? (
        
          <div className="flex-1 flex flex-col items-center justify-center w-full px-6 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="relative w-full max-w-4xl flex flex-col items-center justify-center bg-white rounded-3xl shadow-2xl p-6"
            >
              <motion.img
                key={selectedLesson.slides[slideIndex].id}
                src={selectedLesson.slides[slideIndex].image}
                alt={`Slide ${slideIndex + 1}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-[400px] md:h-[500px] object-contain rounded-2xl shadow mb-6 bg-white"
              />
              <p className="text-gray-800 text-lg md:text-xl text-center mb-6 font-semibold">
                {selectedLesson.slides[slideIndex].caption}
              </p>

              <div className="flex gap-6 mb-12">
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.95 }} 
                  onClick={handlePrev} 
                  disabled={slideIndex === 0} 
                  className="px-8 py-4 bg-sky-400 text-white font-bold rounded-full shadow hover:bg-sky-500 transition-all disabled:opacity-50 text-lg"
                >
                  🔙 ย้อนกลับ
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.95 }} 
                  onClick={handleNext} 
                  disabled={slideIndex === selectedLesson.slides.length - 1} 
                  className="px-8 py-4 bg-sky-600 text-white font-bold rounded-full shadow hover:bg-sky-700 transition-all disabled:opacity-50 text-lg"
                >
                  ▶️ ถัดไป
                </motion.button>
              </div>
            </motion.div>
          </div>
        ) : selectedLesson.content ? (
          
          <div className="flex-1 flex flex-col items-center justify-center w-full px-6 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="relative w-full max-w-4xl flex flex-col items-center justify-center bg-white rounded-3xl shadow-2xl p-10 space-y-6"
            >
              <h2 className="text-2xl md:text-3xl font-extrabold text-sky-700 mb-4">
                🛸 Drone Simulator (Dronesim)
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Drone Simulator หรือที่เรียกสั้น ๆ ว่า <span className="font-bold text-sky-600">Dronesim</span> 
                คือโปรแกรมที่สร้างสภาพแวดล้อมเสมือนจริงสำหรับการฝึกควบคุมโดรน
                โดยไม่ต้องเสี่ยงกับการบินจริง
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                ผู้เรียนสามารถฝึกบินขึ้น ลง หมุน ซ้าย ขวา รวมถึงการบินผ่านสิ่งกีดขวาง
                และสภาพอากาศต่าง ๆ ได้อย่างปลอดภัย
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                ประโยชน์ของ Dronesim คือช่วยประหยัดค่าใช้จ่าย ลดความเสียหายหากทำผิดพลาด
                และยังสามารถฝึกซ้ำ ๆ ได้จนกว่าจะชำนาญ
              </p>
              <p className="text-gray-700 text-lg leading-relaxed font-semibold">
                👉 สรุป: Dronesim เป็นเครื่องมือที่เหมาะสำหรับผู้เริ่มต้น
                ไปจนถึงมืออาชีพที่ต้องการฝึกทักษะการบินโดรนในสภาพแวดล้อมเสมือนจริง
              </p>
            </motion.div>
          </div>
        ) : selectedLesson.video ? (
         
          <div className="flex-1 flex flex-col items-center justify-center w-full px-6 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="relative w-full max-w-4xl flex flex-col items-center justify-center bg-white rounded-3xl shadow-2xl p-6"
            >
              <motion.video 
                key={selectedLesson.video} 
                src={selectedLesson.video} 
                controls 
                autoPlay 
                loop 
                muted 
                className="w-full h-[400px] md:h-[500px] object-contain rounded-2xl shadow mb-6 bg-white" 
              />
              <p className="text-gray-800 text-lg md:text-xl text-center mb-6 font-semibold">
                การควบคุมการหมุนและตีลังกา
              </p>
            </motion.div>
          </div>
        ) : null)}

      
      <div className="flex justify-center mb-12">
        <motion.button 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.95 }} 
          onClick={() => setSelectedLesson(null)} 
          className="px-10 py-4 bg-sky-500 text-white font-bold rounded-full shadow-lg hover:bg-sky-600 transition-all text-lg"
        >
          🔖 กลับไปเลือกบทเรียน
        </motion.button>
      </div>
    </div>
  );
}
