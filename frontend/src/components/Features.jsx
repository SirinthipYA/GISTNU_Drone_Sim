"use client";
import { motion } from "framer-motion";

const features = [
  {
    icon: "🔬",
    title: "Science",
    desc: "เข้าใจหลักการฟิสิกส์และการบิน เช่น แรงยก อากาศพลศาสตร์ และสภาพอากาศ ผ่านการจำลองการบินโดรน",
  },
  {
    icon: "💻",
    title: "Technology",
    desc: "ฝึกใช้เทคโนโลยีการควบคุมโดรน ซอฟต์แวร์ซิมมูเลชัน และระบบอัตโนมัติ เพื่อพัฒนาทักษะดิจิทัล",
  },
  {
    icon: "⚙️",
    title: "Engineering",
    desc: "เรียนรู้การออกแบบโครงสร้างโดรน การปรับแต่งมอเตอร์ ใบพัด และการแก้ปัญหาเชิงวิศวกรรม",
  },
  {
    icon: "🎨",
    title: "Arts",
    desc: "ใช้โดรนในการถ่ายภาพ วิดีโอ และสร้างผลงานเชิงสร้างสรรค์จากมุมมองที่แตกต่าง",
  },
  {
    icon: "📊",
    title: "Mathematics",
    desc: "ประยุกต์ใช้คณิตศาสตร์ เช่น การคำนวณระยะทาง ความเร็ว พลังงาน และการควบคุมการบินอย่างแม่นยำ",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-orange-50 to-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-extrabold text-center mb-20 
          bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 
          text-transparent bg-clip-text tracking-wider drop-shadow-xl"
        >
          STEAM
        </motion.h2>

      
        {features.map(({ icon, title, desc }, idx) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className={`flex flex-col md:flex-row items-center gap-8 mb-16 ${
              idx % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
   
            <div className="flex-shrink-0 text-6xl transform transition-transform duration-500 hover:scale-125 hover:rotate-12">
              {icon}
            </div>

            {/* Card */}
            <div className="md:w-1/2 p-6 rounded-2xl shadow-lg hover:shadow-2xl 
              transition duration-500 bg-white/70 backdrop-blur-lg 
              border border-orange-300 hover:border-orange-500 
              hover:-translate-y-2">
              <h3 className="text-3xl font-bold mb-3 text-orange-600">{title}</h3>
              <p className="text-gray-700 leading-relaxed">{desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}