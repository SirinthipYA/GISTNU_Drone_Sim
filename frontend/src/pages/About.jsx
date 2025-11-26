import React from "react";
import { FaRocket, FaCogs, FaGraduationCap } from "react-icons/fa";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-[#e6f2fa] font-kanit">
      {/* Content */}
      <div className="flex-1 py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-3xl p-10 md:p-16 space-y-16">

          {/* Header */}
          <section className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
              สื่อการเรียนรู้การจำลองบินโดรน (DroneSimulator)
            </h1>
            <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              แพลตฟอร์มฝึกฝนการบินโดรนเสมือนจริงสำหรับเยาวชนและผู้เริ่มต้น
              เพื่อพัฒนาทักษะการควบคุมอย่างปลอดภัยและเข้าถึงได้ฟรี
            </p>
          </section>

          {/* Background */}
          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-4">
              ความเป็นมา
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              การฝึกบินโดรนจริงมีค่าใช้จ่ายสูงและเสี่ยงต่อการเสียหายของอุปกรณ์
              ทำให้ผู้เริ่มต้นหลายคนขาดโอกาสในการฝึกอย่างเต็มที่
              เราจึงพัฒนา DroneSimulator เพื่อเป็นพื้นที่ฝึกฝนเสมือนจริง
              ใช้งานง่าย ปลอดภัย และช่วยให้ผู้เรียนเข้าใจหลักการบินก่อนนำไปใช้จริง
            </p>
          </section>

          {/* Objectives */}
          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-4">
              วัตถุประสงค์
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 text-lg">
              <li>พัฒนาทักษะการควบคุมโดรนในสภาพแวดล้อมจำลอง</li>
              <li>ลดความเสี่ยงจากการฝึกบินโดรนจริง</li>
              <li>เพิ่มโอกาสให้ผู้เรียนเข้าถึงการฝึกได้ฟรี</li>
              <li>สร้างแรงบันดาลใจให้เยาวชนสนใจเทคโนโลยีและนวัตกรรม</li>
            </ul>
          </section>

          {/* Features */}
          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-8 text-center">
              จุดเด่นของระบบ
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 bg-gradient-to-br from-blue-50 via-blue-100 to-white rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <FaRocket className="text-blue-700 text-5xl mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2 text-gray-800">ระบบฝึกบินเสมือนจริง</h3>
                <p className="text-gray-600 text-base">
                  จำลองการบินแบบ 3D พร้อมสภาพแวดล้อมหลากหลาย
                </p>
              </div>
              <div className="p-8 bg-gradient-to-br from-blue-50 via-blue-100 to-white rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <FaCogs className="text-blue-700 text-5xl mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2 text-gray-800">ภารกิจหลากหลาย</h3>
                <p className="text-gray-600 text-base">
                  แบบฝึกฝนหลายระดับ เพิ่มทักษะอย่างต่อเนื่อง
                </p>
              </div>
              <div className="p-8 bg-gradient-to-br from-blue-50 via-blue-100 to-white rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <FaGraduationCap className="text-blue-700 text-5xl mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2 text-gray-800">ติดตามผลการเรียนรู้</h3>
                <p className="text-gray-600 text-base">
                  แสดงสถิติและความก้าวหน้าในการฝึกบิน
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
