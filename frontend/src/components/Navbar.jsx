import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between
                  bg-gradient-to-br from-[#01263a] to-[#045d75] shadow-md
                  transition-all duration-300
                  ${scrolled ? "py-3" : "py-6"} px-14`}
    >
     
      <div>
        <NavLink to="/" end>
          <img
            src="https://gistnu.wordpress.com/wp-content/uploads/2017/02/logo_gistv1-e1487488783854.png"
            alt="GISTNU Logo"
            className={`transition-all duration-300 ${scrolled ? "h-8" : "h-10"}`}
          />
        </NavLink>
      </div>

     
      <ul className="flex gap-8 text-white font-semibold">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-orange-600 text-orange-600"
                : "hover:text-orange-500 transition-colors"
            }
          >
            หน้าหลัก
          </NavLink>
        </li>

        
        <li className="relative group">
          <span className="cursor-pointer select-none">โหมดฝึกหัด</span>
          <ul className="absolute left-0 mt-2 bg-[#01263a] text-white rounded-lg shadow-lg min-w-[160px] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top">
            <li>
              <NavLink
                to="/practice"
                className="block px-4 py-2 hover:bg-orange-600 hover:rounded-lg"
              >
                DroneSimulator
              </NavLink>
            </li>
            <li>
              <span className="block px-4 py-2 text-gray-400 cursor-not-allowed">
                ConnectTello
              </span>
            </li>
          </ul>
        </li>

        <li>
          <NavLink
            to="/GuideAndClassroom"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-orange-600 text-orange-600"
                : "hover:text-orange-500 transition-colors"
            }
          >
            คู่มือ/ห้องเรียนโดรน
          </NavLink>
        </li>

       
        <li className="relative group">
          <span className="cursor-pointer select-none">ข้อมูลระบบ</span>
          <ul className="absolute left-0 mt-2 bg-[#01263a] text-white rounded-lg shadow-lg min-w-[160px] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top">
            <li>
              <NavLink
                to="/About"
                className="block px-4 py-2 hover:bg-orange-600 hover:rounded-lg"
              >
                เกี่ยวกับระบบ
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Objectives"
                className="block px-4 py-2 hover:bg-orange-600 hover:rounded-lg"
              >
                ติดต่อเรา
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Features"
                className="block px-4 py-2 hover:bg-orange-600 hover:rounded-lg"
              >
                FAQ
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Team"
                className="block px-4 py-2 hover:bg-orange-600 hover:rounded-lg"
              >
                ทีมพัฒนา
              </NavLink>
            </li>
          </ul>
        </li>
      </ul>

    
      <div>
        <NavLink
          to="/practice"
          className="bg-gradient-to-br from-orange-400 to-orange-700 text-white px-6 py-2 rounded-full font-semibold 
                     shadow-lg hover:shadow-xl hover:from-orange-500 hover:to-orange-800 transition-all"
        >
          Dronesim
        </NavLink>
      </div>
    </nav>
  );
}
