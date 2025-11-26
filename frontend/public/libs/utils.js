function log(text) {
  const timestamp = new Date().toLocaleTimeString();
  const logBox = document.getElementById('logBox');
  logBox.value += `[${timestamp}] ${text}\n`;
  logBox.scrollTop = logBox.scrollHeight;
}

function updateTimer() {
  if (timerInterval) clearInterval(timerInterval);
  if (!startTime) return;

  timerInterval = setInterval(() => {
    const now = Date.now();
    const total = elapsedTime + (now - startTime) / 1000;
    document.getElementById('timerLabel').textContent = `เวลาบิน: ${total.toFixed(1)} วินาที`;
  }, 100);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateDistance() {
  document.getElementById('distanceLabel').textContent = `ระยะทางบิน: ${simulator.totalDistance.toFixed(1)} เซนติเมตร`;
}

function updateHeight() {
  document.getElementById('heightLabel').textContent = `ความสูง: ${simulator.y.toFixed(1)} เซนติเมตร`; // Y is height
}

function checkOrigin() {
  const mission = getCurrentMission();
  // Skip origin check if no mission is selected
  if (!mission || mission === "ไม่ระบุภารกิจ") {
    return;
  }

  const { x, y, z } = simulator;
  const atStartXZ = Math.hypot(x, z) < 10; // Z is forward/backward
  const atGroundY = y < 10; // Y is height
  if (atStartXZ && atGroundY) {
    const successMessage = `${mission} สำเร็จ! โดรนกลับถึงจุดเริ่มต้น และลงจอดเรียบร้อย`;
    alert(successMessage);
    log(`✅ ${successMessage}`);
    document.getElementById('missionDescription').textContent = successMessage;
  }
}

function checkMissionStatus() {
  const mission = getCurrentMission();
  // If no mission is selected, allow free flight and mark as complete
  if (!mission || mission === "ไม่ระบุภารกิจ") {
    const freeFlightMessage = "โหมดบินอิสระ: การบินเสร็จสมบูรณ์";
    alert(freeFlightMessage);
    log(`✅ ${freeFlightMessage}`);
    document.getElementById('missionDescription').textContent = freeFlightMessage;
    return;
  }

  const { x, y, z } = simulator;
  const atStartXZ = Math.hypot(x, z) < 10; // Z is forward/backward
  const atGroundY = y < 10; // Y is height
  
  if (atStartXZ && atGroundY) {
    const successMessage = `${mission} สำเร็จ! โดรนกลับถึงจุดเริ่มต้นและลงจอดเรียบร้อย`;
    alert(successMessage);
    log(`✅ ${successMessage}`);
    document.getElementById('missionDescription').textContent = successMessage;
  } else {
    const failureMessage = `${mission} ไม่สำเร็จ! โดรนไม่ได้กลับถึงจุดเริ่มต้น`;
    alert(failureMessage);
    log(`❌ ${failureMessage}`);
    document.getElementById('missionDescription').textContent = failureMessage;
  }
}

function validateNumber(value, defaultValue, type) {
  const num = parseFloat(value);
  if (isNaN(num) || num <= 0) {
    log(`${type}ไม่ถูกต้อง ใช้ค่าเริ่มต้น ${defaultValue}`);
    return defaultValue;
  }
  return num;
}

function reset() {
  simulator.reset();
  startTime = null;
  elapsedTime = 0;
  stopTimer();

  document.getElementById('timerLabel').textContent = 'เวลาบิน: 0.0 วินาที';
  document.getElementById('distanceLabel').textContent = 'ระยะทางบิน: 0.0 เซนติเมตร';
  document.getElementById('heightLabel').textContent = 'ความสูง: 0.0 เซนติเมตร';
  document.getElementById('logBox').value = '';
  document.getElementById('missionDescription').textContent = 'โจทย์ภารกิจ: ยังไม่ได้เลือกภารกิจ';
  log('รีเซ็ตระบบ');
}