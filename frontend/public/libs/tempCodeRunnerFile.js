  if (atStartXY && atGroundZ) {
    const mission = getCurrentMission() || "ไม่ระบุภารกิจ";
    const successMessage = `${mission} สำเร็จ! โดรนกลับถึงจุดเริ่มต้น และลงจอดเรียบร้อย`;
    alert(successMessage);
    log(`✅ ${successMessage}`);
    document.getElementById('missionDescription').textContent = successMessage;
  }

function checkMissionStatus() {
  const { x, y, z } = simulator;
  const atStartXY = Math.hypot(x, y) < 10;
  const atGroundZ = z < 10;
  const mission = getCurrentMission() || "ไม่ระบุภารกิจ";
  
  if (atStartXY && atGroundZ) {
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