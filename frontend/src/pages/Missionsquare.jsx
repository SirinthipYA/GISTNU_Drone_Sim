import React, { useEffect } from "react";

const MissionSquare = () => {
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

      // ✅ โหลดภารกิจ 2 อัตโนมัติ (บินสี่เหลี่ยม)
      setTimeout(() => {
        if (window.loadMission2) {
          window.loadMission2();
        } else {
          console.error("loadMission2 not found");
        }
      }, 500);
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

  return (
    <div className="min-h-screen pt-20 p-6 bg-gradient-to-b from-blue-50 to-white font-sans">
      <h1 className="text-4xl font-extrabold text-center mb-6 text-blue-900 animate-pulse drop-shadow-lg">
        🚁 Drone Blocks Simulator
      </h1>

      <div className="flex gap-4 flex-1 mb-4 h-[75vh]">
        {/* Blockly Workspace */}
        <div className="flex-[0.8] min-w-[500px] h-full border-2 border-blue-300 rounded-xl shadow-lg overflow-hidden bg-white">
          <div id="blocklyDiv" className="h-full w-full"></div>
        </div>

        {/* Simulator + Controls */}
        <div className="flex-[1] flex flex-col gap-3 h-full">
          {/* Mission Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 shadow-md">
            <div id="missionDescription" className="mb-2 font-semibold text-blue-900 text-md">
              โจทย์ภารกิจ: บินสี่เหลี่ยม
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

          {/* 3D Simulation */}
          <div
            id="threejsCanvas"
            className="flex-1 border-2 border-blue-300 rounded-xl shadow-lg mt-2 bg-white"
          ></div>

          {/* Control Buttons */}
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
            {/* ✅ เหลือเฉพาะภารกิจ 2 */}
            <button
              onClick={() => window.loadMission2?.()}
              className="px-6 py-3 bg-green-500 text-white text-lg font-semibold rounded-xl hover:bg-green-600 transition-all shadow-lg"
            >
              ภารกิจ 2 : บินสี่เหลี่ยม
            </button>
          </div>
        </div>
      </div>

      {/* Log Box */}
      <textarea
        id="logBox"
        readOnly
        className="w-full h-[200px] border-2 border-blue-200 rounded-xl p-2 font-mono text-sm bg-blue-50 text-blue-900 shadow-inner mt-4"
        placeholder="Log จะปรากฏที่นี่"
      ></textarea>
    </div>
  );
};

export default MissionSquare;
