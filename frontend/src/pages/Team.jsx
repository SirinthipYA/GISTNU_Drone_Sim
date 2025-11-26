import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Footer from "../components/Footer";

const advisors = [
  {
    name: "นายภาสุระ ศรีสุระ",
    role: "ที่ปรึกษา",
    image: "https://www.gistnu.nu.ac.th/img/buon.jpg",
    github: "#",
    linkedin: "#",
    email: "mailto:someone@example.com",
  },
];

const teamMembers = [
  {
    name: "ทรงวุฒิ ตรองจิต",
    role: "Frontend Developer",
    image: "https://scontent-bkk1-1.xx.fbcdn.net/v/t39.30808-6/508383515_3030563877121289_2747145311898058649_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=qcEdSitXcksQ7kNvwGQV9Pq&_nc_oc=AdkTC6ZsbXN0TpDajPpS5rnkXfH8E7pdFnKZsTvZlzkeTdXHqdT1R5tcvr9jpGZqbTU&_nc_zt=23&_nc_ht=scontent-bkk1-1.xx&_nc_gid=QAsAmA5q1weXeVrJXnocEA&oh=00_AfV7IHWetd2nJ7FqcVIt-rW5fdkPfmCGlTqnifo0G7v4pg&oe=68A310C5",
    github: "#",
    linkedin: "#",
    email: "mailto:someone@example.com",
  },
  {
    name: "อรบุษป์ ชมศรี",
    role: "3D Model Designer",
    image: "https://scontent-bkk1-1.xx.fbcdn.net/v/t39.30808-6/504903683_4139967109608355_5818001006934209636_n.jpg?stp=cp6_dst-jpg_p526x296_tt6&_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=46Et20SdNQsQ7kNvwGdhstB&_nc_oc=AdnA_jV3vERz0MHu4mJvQqOWIqit19zDZiO5HNgidX4EGnCnUvvq36UsMiN6V6n5kLs&_nc_zt=23&_nc_ht=scontent-bkk1-1.xx&_nc_gid=tw9Ndsl2jIdSYmGb4bMf4w&oh=00_AfWPBXNUQWFrbH0UCkorN_bAWjpeDoLslLw2sPwx4ZJ7GA&oe=68A32DE3",
    github: "#",
    linkedin: "#",
    email: "mailto:someone@example.com",
  },
];

export default function Team() {
  const renderPersonCard = (person) => (
    <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 w-80 sm:w-96">
      <div className="p-8 flex flex-col items-center">
        <div className="w-48 h-48 mb-6 rounded-full overflow-hidden border-4 border-blue-300 shadow-inner">
          <img
            src={person.image}
            alt={person.name}
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          {person.name}
        </h3>
        <p className="text-blue-700 text-lg mb-8 text-center uppercase tracking-wide">
          {person.role}
        </p>

        <div className="flex justify-center gap-6 text-gray-500 text-3xl">
          <a href={person.github} target="_blank" rel="noreferrer" className="hover:text-gray-800 hover:scale-110 transition-transform">
            <FaGithub />
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-700 hover:scale-110 transition-transform">
            <FaLinkedin />
          </a>
          <a href={person.email} className="hover:text-red-600 hover:scale-110 transition-transform">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-white font-kanit">
      <main className="flex-1 py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-6 tracking-wide">
            ทีมพัฒนา DroneSimulator
          </h1>
          <p className="text-gray-600 mb-20 max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            กลุ่มผู้พัฒนาที่ทุ่มเทในการสร้างสื่อการเรียนรู้การจำลองบินโดรน
            เพื่อให้ทุกคนสามารถฝึกบินโดรนได้อย่างปลอดภัยและมีประสิทธิภาพ
          </p>

          
          <h2 className="text-3xl font-bold text-blue-700 mb-8">ที่ปรึกษา</h2>
          <div className="flex justify-center mb-16">
            {advisors.map((advisor, idx) => (
              <div key={idx}>{renderPersonCard(advisor)}</div>
            ))}
          </div>

          <h2 className="text-3xl font-bold text-blue-700 mb-8">ทีมงาน</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 justify-items-center">
            {teamMembers.map((member, idx) => (
              <div key={idx}>{renderPersonCard(member)}</div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
