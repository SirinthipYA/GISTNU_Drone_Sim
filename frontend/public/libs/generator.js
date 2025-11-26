const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

Blockly.JavaScript['drone_takeoff'] = () => `
  async function drone_takeoff() {
    if (simulator.takeoff()) {
      startTime = Date.now();
      updateTimer();
      log("เริ่มบิน");
      await delay(2000);
    } else {
      log("กำลังบินอยู่แล้ว");
    }
  }
  await drone_takeoff();
`;

Blockly.JavaScript['drone_land'] = () => `
  async function drone_land() {
    if (simulator.land()) {
      const flightDuration = (Date.now() - startTime) / 1000;
      elapsedTime += flightDuration;
      startTime = null;
      stopTimer();
      document.getElementById('timerLabel').textContent = 'เวลาบินทั้งหมด: ' + flightDuration.toFixed(1) + ' วินาที';
      log("ลงจอด ใช้เวลาบิน " + flightDuration.toFixed(1) + " วินาที");
      checkMissionStatus();
      await delay(2000);
    } else {
      log("ไม่ได้บินอยู่");
    }
  }
  await drone_land();
`;

Blockly.JavaScript['drone_move_forward'] = (block) => {
  const distance = Blockly.JavaScript.valueToCode(block, 'DISTANCE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_move_forward() {
      var distance = validateNumber(${distance}, 50, "ระยะทาง");
      simulator.moveForward(distance);
      updateDistance();
      log("ถอยหลัง " + distance.toFixed(1) + " เซนติเมตร");
      checkOrigin();
      await delay(2000);
    }
    await drone_move_forward();
`;
};

Blockly.JavaScript['drone_move_backward'] = (block) => {
  const distance = Blockly.JavaScript.valueToCode(block, 'DISTANCE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_move_backward() {
      var distance = validateNumber(${distance}, 50, "ระยะทาง");
      simulator.moveBackward(distance);
      updateDistance();
      log("เดินหน้า " + distance.toFixed(1) + " เซนติเมตร");
      checkOrigin();
      await delay(2000);
    }
    await drone_move_backward();
`;
};

Blockly.JavaScript['drone_move_up'] = (block) => {
  const distance = Blockly.JavaScript.valueToCode(block, 'DISTANCE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_move_up() {
      console.log("Executing drone_move_up with distance:", ${distance});
      var distance = validateNumber(${distance}, 50, "ระยะทาง");
      simulator.moveUp(distance);
      updateDistance();
      log("บินขึ้น " + distance.toFixed(1) + " เซนติเมตร");
      checkOrigin();
      await delay(2000);
    }
    await drone_move_up();
`;
};

Blockly.JavaScript['drone_move_down'] = (block) => {
  const distance = Blockly.JavaScript.valueToCode(block, 'DISTANCE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_move_down() {
      var distance = validateNumber(${distance}, 50, "ระยะทาง");
      simulator.moveDown(distance);
      updateDistance();
      log("บินลง " + distance.toFixed(1) + " เซนติเมตร");
      checkOrigin();
      await delay(2000);
    }
    await drone_move_down();
`;
};

Blockly.JavaScript['drone_rotate_left'] = (block) => {
  const degree = Blockly.JavaScript.valueToCode(block, 'DEGREE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_rotate_left() {
      var degree = validateNumber(${degree}, 90, "มุม");
      simulator.rotateLeft(degree);
      log("หมุนขวา " + degree.toFixed(1) + " องศา");
      await delay(2000);
    }
    await drone_rotate_left();
`;
};

Blockly.JavaScript['drone_rotate_right'] = (block) => {
  const degree = Blockly.JavaScript.valueToCode(block, 'DEGREE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_rotate_right() {
      var degree = validateNumber(${degree}, 90, "มุม");
      simulator.rotateRight(degree);
      log("หมุนซ้าย " + degree.toFixed(1) + " องศา");
      await delay(2000);
    }
    await drone_rotate_right();
`;
};

Blockly.JavaScript['drone_move_forward_left'] = (block) => {
  const distance = Blockly.JavaScript.valueToCode(block, 'DISTANCE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_move_forward_left() {
      var distance = validateNumber(${distance}, 50, "ระยะทาง");
      simulator.rotateRight(90);
      simulator.moveForward(distance);
      updateDistance();
      log("เดินหน้าขวา " + distance.toFixed(1) + " เซนติเมตร");
      checkOrigin();
      await delay(2000);
    }
    await drone_move_forward_left();
`;
};

Blockly.JavaScript['drone_move_forward_right'] = (block) => {
  const distance = Blockly.JavaScript.valueToCode(block, 'DISTANCE', Blockly.JavaScript.ORDER_ATOMIC) || 0;
  return `
    async function drone_move_forward_right() {
      var distance = validateNumber(${distance}, 50, "ระยะทาง");
      simulator.rotateLeft(90);
      simulator.moveForward(distance);
      updateDistance();
      log("เดินหน้าซ้าย " + distance.toFixed(1) + " เซนติเมตร");
      checkOrigin();
      await delay(2000);
    }
    await drone_move_forward_right();
`;
};

Blockly.JavaScript['controls_repeat_ext'] = function(block) {
  const repeats = Blockly.JavaScript.valueToCode(block, 'TIMES', Blockly.JavaScript.ORDER_ATOMIC) || '0';
  let branch = Blockly.JavaScript.statementToCode(block, 'DO');
  branch = Blockly.JavaScript.addLoopTrap(branch, block);
  return `
    async function repeat_loop() {
      var repeats = validateNumber(${repeats}, 3, "จำนวนครั้งวนซ้ำ");
      for (var count = 0; count < repeats; count++) {
        ${branch}
      }
    }
    await repeat_loop();
  `;
};

async function runCode() {
  const code = Blockly.JavaScript.workspaceToCode(workspace);
  console.log("Generated Blockly code:", code);
  try {
    await eval(`(async () => { ${code} })()`);
  } catch (e) {
    console.error("Execution error:", e);
    log('ข้อผิดพลาด: ' + e.message);
    alert('เกิดข้อผิดพลาด: ' + e.message);
  }
}
