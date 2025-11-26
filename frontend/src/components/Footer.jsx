import React from "react";
import { FaFacebookF, FaLine } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-br from-[#01263a] to-[#045d75] text-[#e0f7fa] shadow-2xl relative z-50">
      <div className="max-w-[1400px] mx-auto flex flex-wrap gap-12 justify-between px-6 py-12 md:px-12">
        
        {/* Logo + Address */}
        <div className="flex-1 min-w-[280px] text-sm leading-relaxed">
          <img
            src="https://www.gistnu.nu.ac.th/img/logo.png"
            alt="GISTNU Logo"
            className="w-40 mb-4 cursor-pointer transition-transform duration-300 hover:scale-110 hover:rotate-3 drop-shadow-lg"
          />

          <address className="not-italic space-y-2 text-[#a0e1e5]">
            <p>
              ห้อง CE617 ชั้น 6<br />
              อาคารภาควิชาวิศวกรรมโยธา คณะวิศวกรรมศาสตร์ มหาวิทยาลัยนเรศวร<br />
              ตำบลท่าโพธิ์ อำเภอเมืองพิษณุโลก<br />
              จังหวัดพิษณุโลก 65000
            </p>
            <p>โทร: 055-968707</p>
            <p>
              Email:{" "}
              <a
                href="mailto:gistnu@nu.ac.th"
                className="text-sky-300 font-semibold hover:text-yellow-400 transition-colors"
              >
                gistnu@nu.ac.th
              </a>
            </p>

            <p className="flex items-center gap-2 font-semibold cursor-pointer hover:text-green-400 transition-colors">
              <FaLine className="text-lg" /> gistnu
            </p>
            <p className="flex items-center gap-2 font-semibold">
              <a
                href="https://www.facebook.com/Gistlnnu/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-blue-500 transition-colors"
              >
                <FaFacebookF className="text-lg" /> @gistnu
              </a>
            </p>
          </address>
        </div>

        {/* About */}
        <div className="flex-1 min-w-[280px] text-[#b2ebf2dd]">
          <h3 className="text-yellow-400 font-bold text-lg mb-3 tracking-wide drop-shadow">
            About Us
          </h3>
          <p>
            สถานภูมิภาคเทคโนโลยีอวกาศและภูมิสารสนเทศ ภาคเหนือตอนล่าง (GISTNU)
            เป็นหน่วยงานที่จัดตั้งขึ้นโดยมีวัตถุประสงค์ในการศึกษา ค้นคว้าวิจัย
            เผยแพร่ความรู้ข้อมูลจากดาวเทียมที่จะให้รายละเอียดเกี่ยวกับภาพถ่าย
            ที่สามารถใช้อธิบายสภาพของพื้นที่ที่มีปัญหา
            อันเนื่องมาจากภัยธรรมชาติหรือการกระทำของมนุษย์
            เพื่อนำมาปรับปรุงแก้ไขและวิเคราะห์ข้อมูลประสานงานกับภาครัฐและเอกชน
          </p>
        </div>

        {/* Recent */}
        <div className="flex-1 min-w-[280px] text-[#b2ebf2dd]">
          <h3 className="text-yellow-400 font-bold text-lg mb-3 tracking-wide drop-shadow">
            Recent Blog Posts
          </h3>
          <p>
            หากท่านพบว่ามีข้อมูลใดๆที่ละเมิดทรัพย์สินทางปัญญาปรากฎอยู่ในเว็บไซต์
            โปรดแจ้งให้ทราบเพื่อดำเนินการแก้ปัญหาดังกล่าวโดยเร็วที่สุด
            ติดต่อผู้ดูแลเว็บไซต์
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 min-w-[250px]">
          <h3 className="text-yellow-400 font-bold text-lg mb-3 tracking-wide drop-shadow">
            Navigate
          </h3>
          <ul className="space-y-3">
            {[
              { label: "หน้าหลัก", path: "/" },
              { label: "เกี่ยวกับเรา", path: "/about" },
              { label: "ทีมงาน", path: "/team" },
              { label: "หลักสูตรอบรมประจำปี", path: "/courses" },
              { label: "ฝึกงาน & สหกิจศึกษา", path: "/internship" },
              { label: "ติดต่อเรา", path: "/contact" },
            ].map((item, i) => (
              <li key={i}>
                <a
                  href={item.path}
                  className="relative text-sky-300 font-semibold hover:text-yellow-400 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-yellow-400 hover:after:w-full after:transition-all"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom */}
      <div className="max-w-[1400px] mx-auto border-t border-[#01575b88] text-center text-sm text-[#80deea99] py-6 mt-10 select-none">
        © 2025 <span className="text-yellow-400 font-bold tracking-wider">GISTNU</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
