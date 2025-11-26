import React from "react";
import { FaUserGraduate, FaChalkboardTeacher, FaTools, FaUsers } from "react-icons/fa";

const audienceList = [
  {
    title: "เด็กนักเรียน",
    icon: <FaUserGraduate className="text-orange-600 text-4xl mb-2" />,
    description: "เรียนรู้พื้นฐานการบินโดรนแบบปลอดภัยและสนุก",
  },
  {
    title: "ครูผู้สอน",
    icon: <FaChalkboardTeacher className="text-orange-600 text-4xl mb-2" />,
    description: "นำไปใช้ในห้องเรียนเสริมความรู้เทคโนโลยีให้กับนักเรียน",
  },
  {
    title: "ผู้เริ่มต้นหัดบิน",
    icon: <FaTools className="text-orange-600 text-4xl mb-2" />,
    description: "ฝึกฝนก่อนลงสนามจริง ด้วยระบบจำลองที่เข้าใจง่าย",
  },
  {
    title: "ผู้ปกครอง",
    icon: <FaUsers className="text-orange-600 text-4xl mb-2" />,
    description: "ช่วยให้ลูกเรียนรู้เทคโนโลยีอย่างปลอดภัยในโลกจำลอง",
  },
];

export default function TargetAudience() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 font-kanit mb-10">
          เหมาะกับใคร?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {audienceList.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-orange-200 shadow-md rounded-xl p-6 transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex flex-col items-center text-center">
                {item.icon}
                <h3 className="text-xl font-semibold text-slate-700 font-kanit mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed font-kanit">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
