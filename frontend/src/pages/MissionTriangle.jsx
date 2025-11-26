import React, { useEffect, useState } from "react";

const Mission1 = () => {
  const [resultMessage, setResultMessage] = useState(""); 
  const [showResult, setShowResult] = useState(false); 

  useEffect(() => {
    const loadCSS = (href) =>
      new Promise((resolve, reject) => {
        if (document.querySelector(`link[href="/libs/${href}"]`)) return resolve();
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = `/libs/${href}`;
        link.onload = resolve;
        link.onerror = reject;
        document.head.appendChild(link);
      });

    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="/libs/${src}"]`)) return resolve();
        const script = document.createElement("script");
        script.src = `/libs/${src}`;
        script.async = false;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });

    const styles = ["style.css", "fonts.css"];
    const scripts = [
      "three.min.js",
      "OrbitControls.js",
      "blockly.min.js",
      "javascript_compressed.js",
      "blocks.js",
      "generator.js",
      "missions.js",
      "simulator.js",
      "utils.js",
    ];

    const initializeBlockly = () => {
      if (!window.Blockly) return console.error("Blockly not loaded!");
      const blocklyDiv = document.getElementById("blocklyDiv");
      if (!blocklyDiv) return console.error("blocklyDiv not found");

      window.Blockly.inject("blocklyDiv", {
        toolbox: null,
        grid: { spacing: 20, length: 3, colour: "#cce6ff", snap: true },
        trashcan: true,
        scrollbars: true,
        zoom: {
          controls: true,
          wheel: true,
          startScale: 1,
          maxScale: 3,
          minScale: 0.3,
          scaleSpeed: 1.2,
        },
      });

      setTimeout(() => {
        if (window.loadMission1) window.loadMission1();
      }, 500);

      window.onMissionResult = (success) => {
        setResultMessage(success ? "🎉 ภารกิจสำเร็จ!" : "❌ ภารกิจล้มเหลว!");
        setShowResult(true);
        setTimeout(() => setShowResult(false), 3000);  // ปิดหลัง 3 วินาที
      };
    };

    Promise.all(styles.map(loadCSS))
      .then(() => Promise.all(scripts.map(loadScript)))
      .then(() => initializeBlockly())
      .catch((err) => console.error("❌ Failed to load resource:", err));

    return () => {
      styles.forEach((s) => document.querySelector(`link[href="/libs/${s}"]`)?.remove());
      scripts.forEach((s) => document.querySelector(`script[src="/libs/${s}"]`)?.remove());
    };
  }, []);

  const handleCloseModal = () => {
    setShowResult(false);  // ปิด modal เมื่อผู้ใช้กดปิด
  };

  return (
    <div className="relative min-h-screen pt-20 p-6 bg-gradient-to-b from-blue-50 to-white font-sans">
      <h1 className="text-4xl font-extrabold text-center mb-6 text-blue-900 animate-pulse drop-shadow-lg">
        🚁 ภารกิจบินสามหลี่ยม 
      </h1>

      <div className="flex gap-4 flex-1 mb-4 h-[75vh]">
        <div className="flex-[0.8] min-w-[500px] h-full border-2 border-blue-300 rounded-xl shadow-lg overflow-hidden bg-white">
          <div id="blocklyDiv" className="h-full w-full"></div>
        </div>

        <div className="flex-[1] flex flex-col gap-3 h-full">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 shadow-md">
            <div id="missionDescription" className="mb-2 font-semibold text-blue-900 text-md">
              โจทย์ภารกิจ: บินสามเหลี่ยม
            </div>
            <div className="flex justify-between text-blue-700 mb-1">
              <span id="timerLabel">เวลาบิน: 0.0 วินาที</span>
              <span id="distanceLabel">ระยะทาง: 0.0 ซม.</span>
            </div>
            <div className="flex justify-between text-blue-700 mb-1">
              <span id="heightLabel">ความสูง: 0.0 ซม.</span>
              <span className="text-sm text-blue-800">แบตเตอรี่:</span>
            </div>
            <div className="w-full h-3 border border-blue-400 rounded overflow-hidden bg-white">
              <div id="batteryBar" className="h-full bg-green-500 transition-all"></div>
            </div>
            <span id="batteryText" className="text-sm text-blue-800">100%</span>
          </div>

          <div id="threejsCanvas" className="flex-1 border-2 border-blue-300 rounded-xl shadow-lg mt-2 bg-white"></div>

          <div className="flex flex-wrap gap-3 mt-2">
            <button
              onClick={() => window.runCode?.()}
              className="px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-xl hover:bg-blue-600 transition-all shadow-lg"
            >
              ▶ รัน
            </button>
            <button
              onClick={() => window.reset?.()}
              className="px-6 py-3 bg-gray-500 text-white text-lg font-semibold rounded-xl hover:bg-gray-600 transition-all shadow-lg"
            >
              🔄 รีเซ็ต
            </button>
          </div>
        </div>
      </div>

      <textarea
        id="logBox"
        readOnly
        className="w-full h-[200px] border-2 border-blue-200 rounded-xl p-2 font-mono text-sm bg-blue-50 text-blue-900 shadow-inner mt-4"
        placeholder="Log จะปรากฏที่นี่"
      ></textarea>

      {/* Modal Pop-up */}
      {showResult && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white px-10 py-8 rounded-3xl shadow-2xl text-center animate-bounce-in"
            style={{
              maxWidth: '90%',
              width: '400px',
            }}
          >
            <div className="text-5xl mb-4">{resultMessage.startsWith("🎉") ? "🎉" : "❌"}</div>
            <div className="text-2xl font-bold text-gray-800">{resultMessage}</div>
            <button
              onClick={handleCloseModal}
              className="mt-4 px-6 py-2 bg-red-500 text-white text-lg font-semibold rounded-xl hover:bg-red-600 transition-all shadow-lg"
            >
              ✖ ปิด
            </button>
          </div>
        </div>
      )}

      {/* Custom animation */}
      <style>{`
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.7);
          }
          60% {
            opacity: 1;
            transform: scale(1.1);
          }
          80% {
            transform: scale(0.95);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-bounce-in {
          animation: bounceIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Mission1;
