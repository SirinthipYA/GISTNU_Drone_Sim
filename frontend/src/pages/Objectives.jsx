import React from "react";
import Footer from "../components/Footer";

export default function ContactUs() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-kanit">
    
      <main className="flex-grow py-16 px-4 md:px-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-blue-800 mb-12">
          ติดต่อเรา
        </h1>

        <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2">
          
          <div>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="NAME"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="email"
                placeholder="EMAIL"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                rows="6"
                placeholder="MESSAGE"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
              <button
                type="submit"
                className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition-colors font-bold"
              >
                SEND
              </button>
            </form>
          </div>

          
          <div className="space-y-4 text-gray-800">
            <p>
              หากท่านพบว่ามีข้อมูลใดๆ ที่ละเมิดทรัพย์สินทางปัญญาปรากฏอยู่ในเว็บไซต์ โปรดแจ้งให้ทราบเพื่อดำเนินการแก้ปัญหาดังกล่าวโดยเร็วที่สุด
            </p>
            <p>
              ค้นคว้าวิจัย เผยแพร่ความรู้ข้อมูลจากดาวเทียมที่จะให้รายละเอียดเกี่ยวกับภาพถ่ายที่สามารถใช้อธิบายสภาพของพื้นที่ที่มีปัญหา...
            </p>
            <p><strong>ที่อยู่ :</strong> ห้อง CE617 ชั้น 6 อาคารภาควิชาวิศวกรรมโยธา คณะวิศวกรรมศาสตร์ มหาวิทยาลัยนเรศวร, ตำบลท่าโพธิ์, อำเภอเมืองพิษณุโลก, จังหวัดพิษณุโลก 65000</p>
            <p><strong>โทรศัพท์ :</strong> 055-968707</p>
            <p><strong>Email :</strong> gistnu@nu.ac.th</p>
            <p><strong>Facebook :</strong> Gistnu</p>
            <p><strong>เปิดให้บริการ :</strong> 08:30 - 16:30 น.</p>
          </div>
        </div>

      
<div className="mt-12 flex justify-center">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.675568272045!2d100.19370437498068!3d16.74303202104814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30dfbea2ae8ac66d%3A0xbd6f8f18a85e7f27!2z4Liq4LiW4Liy4LiZ4Lig4Li54Lih4Li04Lig4Liy4LiE4LmA4LiX4LiE4LmC4LiZ4LmC4Lil4Lii4Li14Lit4Lin4LiB4Liy4Lio4LmB4Lil4Liw4Lig4Li54Lih4Li04Liq4Liy4Lij4Liq4LiZ4LmA4LiX4Lio4Lig4Liy4LiE4LmA4Lir4LiZ4Li34Lit4LiV4Lit4LiZ4Lil4LmI4Liy4LiHIOC4oeC4q-C4suC4p-C4tOC4l-C4ouC4suC4peC4seC4ouC4meC5gOC4o-C4qOC4p-C4ow!5e0!3m2!1sth!2sth!4v1755144045802!5m2!1sth!2sth"
    width="70%"
    height="400"
    className="border-0 rounded-lg"
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

      </main>

     
      <Footer />
    </div>
  );
}
