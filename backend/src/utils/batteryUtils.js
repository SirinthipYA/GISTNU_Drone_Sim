// backend/src/utils/batteryUtils.js
const { log } = require('./utils');

function updateBattery(simulator) {
  console.log(`Battery: ${simulator.batteryLevel.toFixed(1)}%`);
}

module.exports = { updateBattery };