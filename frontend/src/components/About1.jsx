import React from "react";
import "./About1.css";

export default function About1() {
  return (
    <div className="about1-container">
      <div className="video-wrapper">
        <iframe
          width="100%"
          height="450"
          src="https://www.youtube.com/embed/wAirreovqcc"
          title="GISTNU Official Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ borderRadius: "15px" }}
        ></iframe>
      </div>

      <div className="contact-wrapper">
        <h2>📞 ติดต่อเรา</h2>
        <p><strong>อีเมล:</strong> <a href="mailto:gistnu@nu.ac.th">gistnu@nu.ac.th</a></p>
        <p><strong>โทรศัพท์:</strong> <a href="tel:+055968707">055-968707</a></p>
        <p><strong>Facebook:</strong> <a href="https://www.facebook.com/Gistlnnu" target="_blank" rel="noopener noreferrer">facebook.com/gistnu</a></p>
        <address style={{ marginTop: "20px", fontStyle: "normal", lineHeight: "1.5", whiteSpace: "pre-line" }}>
          ที่อยู่ :<br />
          ห้อง CE617 ชั้น 6 อาคารภาควิชาวิศวกรรมโยธา คณะวิศวกรรมศาสตร์ มหาวิทยาลัยนเรศวร<br />
          ตำบลท่าโพธิ์ อำเภอเมืองพิษณุโลก<br />
          จังหวัดพิษณุโลก 65000 (สำนักงานชั่วคราว)
        </address>
      </div>
    </div>
  );
}
