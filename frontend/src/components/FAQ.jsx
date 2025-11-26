import React, { useState } from "react";

const faqs = [
  {
    q: "ฉันต้องมีโดรนจริงไหมถึงใช้เว็บนี้ได้?",
    a: "ไม่จำเป็นเลย เว็บนี้ออกแบบมาเพื่อฝึกทักษะและความเข้าใจผ่านการจำลอง",
  },
  {
    q: "เว็บนี้รองรับอุปกรณ์อะไรบ้าง?",
    a: "รองรับทั้ง PC, Tablet และมือถือผ่านเว็บเบราว์เซอร์หลักๆ ทุกชนิด",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 bg-white px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-12 text-center text-orange-600">
          คำถามที่พบบ่อย
        </h2>

        <div className="space-y-6">
          {faqs.map(({ q, a }, i) => (
            <div
              key={i}
              className="border rounded-xl shadow-lg overflow-hidden"
              style={{ perspective: "1000px" }}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex justify-between items-center px-6 py-4 bg-gradient-to-r from-orange-100 to-orange-50 hover:from-orange-200 hover:to-orange-100 transition-colors focus:outline-none"
                aria-expanded={openIndex === i}
                aria-controls={`faq-content-${i}`}
                id={`faq-header-${i}`}
              >
                <span className="text-lg font-semibold text-orange-700">{q}</span>
                <svg
                  className={`w-6 h-6 text-orange-700 transform transition-transform duration-500 ${
                    openIndex === i ? "rotate-180" : "rotate-0"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                id={`faq-content-${i}`}
                role="region"
                aria-labelledby={`faq-header-${i}`}
                className={`px-6 text-orange-900 bg-orange-50 transition-all duration-700 ease-in-out overflow-hidden ${
                  openIndex === i ? "max-h-40 py-4" : "max-h-0"
                }`}
              >
                <p className="leading-relaxed">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
