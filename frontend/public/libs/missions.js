let currentMission = null;

function loadMission1() {
  const mission1Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
   Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission1Xml), workspace);
  currentMission = "ภารกิจ 1: การบินสามเหลี่ยม";
  log("โหลดภารกิจ 1: การบินสามเหลี่ยม");
  document.getElementById('missionDescription').textContent = "ภารกิจ 1: การบินสามเหลี่ยม - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นรูปสามเหลี่ยมในอากาศ โดยเริ่มจากการบินขึ้น เคลื่อนที่ไปข้างหน้า หมุน 120 องศา และทำซ้ำ 3 ครั้งเพื่อสร้างรูปสามเหลี่ยม จากนั้นลงจอดที่จุดเริ่มต้น เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปสามเหลี่ยมสมบูรณ์และลงจอดที่จุดเริ่มต้น ";
}
function loadMission2() {
  const mission2Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission2Xml), workspace);
  currentMission = "ภารกิจ 2: การบินสี่เหลี่ยม";
  log("โหลดภารกิจ 2: การบินสี่เหลี่ยม");
  document.getElementById('missionDescription').textContent = "ภารกิจ 2: การบินสี่เหลี่ยม - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นรูปสี่เหลี่ยมในอากาศ โดยเริ่มจากการบินขึ้น เคลื่อนที่ไปข้างหน้า หมุน 90 องศา และทำซ้ำเพื่อสร้างรูปสี่เหลี่ยม จากนั้นลงจอดที่จุดเริ่มต้น เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปสี่เหลี่ยมสมบูรณ์และลงจอดที่จุดเริ่มต้น";
}
function loadMission3() {
  const mission3Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission3Xml), workspace);
  currentMission = "ภารกิจ 3: การบินรูปดาว";
  log("โหลดภารกิจ 3: การบินรูปดาว");
  document.getElementById('missionDescription').textContent = "ภารกิจ 3: การบินรูปดาว - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นรูปดาว 5 แฉกในอากาศ โดยเริ่มจากการบินขึ้น เคลื่อนที่ไปข้างหน้า หมุน 144 องศา และทำซ้ำ 5 ครั้งเพื่อสร้างรูปดาว จากนั้นลงจอดที่จุดเริ่มต้น เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปดาวสมบูรณ์และลงจอดที่จุดเริ่มต้น";
}
function loadMission4() {
  const mission4Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission4Xml), workspace);
  currentMission = "ภารกิจ 4: การบินเป็นรูปว่าว";
  log("โหลดภารกิจ 4: การบินเป็นรูปว่าว");
  document.getElementById('missionDescription').textContent = "ภารกิจ 4: การบินเป็นรูปว่าว - ทำให้โดรนบินเป็นรูปว่าว โดยบินขึ้น เคลื่อนที่ไปข้างหน้า 30 ซม. หมุนขวา 45 องศา ต่อด้วย 20 ซม. หมุนขวา 135 องศา ทำซ้ำ จากนั้นลงจอดที่จุดเริ่มต้น เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปว่าวสมบูรณ์และลงจอดที่จุดเริ่มต้น";
}
function loadMission5() {
  const mission5Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission5Xml), workspace);
  currentMission = "ภารกิจ 5: การบินเป็นรูปตัว L";
  log("โหลดภารกิจ 5: การบินเป็นรูปตัว L");
  document.getElementById('missionDescription').textContent = "ภารกิจ 5: การบินเป็นรูปตัว L - ทำให้โดรนบินขึ้น, เคลื่อนที่ไปข้างหน้า 50 ซม., หมุนขวา 90 องศา, เคลื่อนที่ไปข้างหน้า 50 ซม., จากนั้นย้อนกลับโดยเคลื่อนที่ถอยหลัง 50 ซม., หมุนซ้าย 90 องศา, เคลื่อนที่ถอยหลัง 50 ซม., และลงจอดที่จุดเริ่มต้น เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปตัว L สมบูรณ์และย้อนกลับเส้นทางเดิมเพื่อลงจอดที่จุดเริ่มต้น";
}
function loadMission6() {
  const mission6Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission6Xml), workspace);
  currentMission = "ภารกิจ 6: การบินเป็นวงกลม";
  log("โหลดภารกิจ 6: การบินเป็นวงกลม");
  document.getElementById('missionDescription').textContent = "ภารกิจ 6: การบินเป็นวงกลม - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นรูปวงกลมในอากาศ โดยเริ่มจากการบินขึ้น เคลื่อนที่ไปข้างหน้า 10 ซม. และหมุน 10 องศา ทำซ้ำ 36 ครั้งเพื่อสร้างรูปวงกลม จากนั้นลงจอดที่จุดเริ่มต้น เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปวงกลมสมบูรณ์และลงจอดที่จุดเริ่มต้น";
}
function loadMission7() {
  const mission7Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission7Xml), workspace);
  currentMission = "ภารกิจ 7: การบินรูปกากาบาท";
  log("โหลดภารกิจ 7: การบินรูปกากาบาท");
  document.getElementById('missionDescription').textContent = "ภารกิจ 7: การบินรูปกากาบาท - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นรูปกากาบาทในอากาศ โดยเริ่มจากการบินขึ้น, เคลื่อนที่ไปข้างหน้า 50 ซม., ถอยหลัง 100 ซม.,เคลื่อนที่ไปข้างหน้า 50 ซม. , หมุนขวา 90 องศา, ทำซ้ำ 2 ครั้ง สุดท้ายลงจอดที่จุดเริ่มต้น. เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปกากาบาทสมบูรณ์เพื่อลงจอดที่จุดเริ่มต้น";
}

function loadMission8() {
  const mission8Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission8Xml), workspace);
  currentMission = "ภารกิจ 8: การบินรูปสี่เหลี่ยมคางหมู";
  log("โหลดภารกิจ 8: การบินรูปสี่เหลี่ยมคางหมู");
  document.getElementById('missionDescription').textContent = "ภารกิจ 8: การบินรูปสี่เหลี่ยมคางหมู - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นรูปสี่เหลี่ยมคางหมูในอากาศ โดยเริ่มจากการบินขึ้น, เคลื่อนที่ไปข้างหน้า 80 ซม., หมุนขวา 45 องศา, เคลื่อนที่ไปข้างหน้า 30 ซม., หมุนขวา 135 องศา, เคลื่อนที่ไปข้างหน้า 50 ซม., หมุนขวา 135 องศา, เคลื่อนที่ไปข้างหน้า 30 ซม., หมุนขวา 45 องศาเพื่อปิดรูป. จากนั้นย้อนกลับโดยหมุนซ้าย 45 องศา, เคลื่อนที่ไปข้างหน้า 30 ซม., หมุนซ้าย 135 องศา, เคลื่อนที่ไปข้างหน้า 50 ซม., หมุนซ้าย 135 องศา, เคลื่อนที่ไปข้างหน้า 30 ซม., หมุนซ้าย 45 องศา, เคลื่อนที่ไปข้างหน้า 80 ซม. สุดท้ายลงจอดที่จุดเริ่มต้น. เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปสี่เหลี่ยมคางหมูสมบูรณ์และย้อนกลับเส้นทางเดิมเพื่อลงจอดที่จุดเริ่มต้น";
}
function loadMission9() {
  const mission9Xml = `
    <xml xmlns="https://developers.google.com/blockly/xml">
    </xml>
  `;
  Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(mission9Xml), workspace);
  currentMission = "ภารกิจ 9: การบินซิกแซก ";
  log("โหลดภารกิจ 9: การบินซิกแซก");
  document.getElementById('missionDescription').textContent = "ภารกิจ 9: การบินซิกแซก  - สร้างโปรแกรมเพื่อควบคุมโดรนให้บินเป็นเส้นซิกแซกในอากาศ โดยเริ่มจากการบินขึ้น, เคลื่อนที่ไปข้างหน้า 50 ซม., หมุนซ้าย 45 องศา, เคลื่อนที่ไปข้างหน้า 50 ซม., หมุนขวา 45 องศา, เคลื่อนที่ไปข้างหน้า 50 ซม., หมุนซ้าย 45 องศา, เคลื่อนที่ไปข้างหน้า 50 ซม., เคลื่อนที่ถอยหลัง 50 ซม.,หมุนขวา 45 องศา,เคลื่อนที่ถอยหลัง 50 ซม.,หมุนซ้าย 45 องศาเคลื่อนที่ถอยหลัง 50 ซม.,หมุนขวา 45 องศาเคลื่อนที่ถอยหลัง 50 ซม., สุดท้ายลงจอด. เป้าหมาย: ทำให้โดรนเคลื่อนที่เป็นรูปซิกแซกสมบูรณ์และกลับไปยังจุดเริ่มต้น";
}


  function getCurrentMission() {
  return currentMission;
}