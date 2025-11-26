// backend/src/utils/utils.js
function log(text) {
  console.log(`[${new Date().toLocaleTimeString()}] ${text}`);
}

function updateTimer() {
  console.log('Timer update not implemented on server');
}

function stopTimer() {
  console.log('Timer stopped on server');
}

function updateDistance(simulator) {
  console.log(`Distance: ${simulator.totalDistance.toFixed(1)} cm`);
}

function updateHeight(simulator) {
  console.log(`Height: ${simulator.z.toFixed(1)} cm`);
}

function checkOrigin(simulator) {
  const { x, y, z } = simulator;
  const atStartXY = Math.hypot(x, y) < 10;
  const atGroundZ = z < 10;
  if (atStartXY && atGroundZ) {
    console.log(`Mission succeeded: Drone returned to origin and landed`);
  }
}

function checkMissionStatus(simulator) {
  const { x, y, z } = simulator;
  const atStartXY = Math.hypot(x, y) < 10;
  const atGroundZ = z < 10;
  if (atStartXY && atGroundZ) {
    console.log(`Mission succeeded: Drone returned to origin and landed`);
  } else {
    console.log(`Mission failed: Drone did not return to origin`);
  }
}

function validateNumber(value, defaultValue, type) {
  const num = parseFloat(value);
  if (isNaN(num) || num <= 0) {
    console.log(`${type} invalid, using default ${defaultValue}`);
    return defaultValue;
  }
  return num;
}

function reset() {
  const simulator = require('../services/drone.service').simulator;
  simulator.reset();
  console.log('System reset');
}

// Mock mission functions (implement in client-side missions.js)
function loadMission1() { console.log('Mission 1 loaded'); }
function loadMission2() { console.log('Mission 2 loaded'); }
function loadMission3() { console.log('Mission 3 loaded'); }
function loadMission4() { console.log('Mission 4 loaded'); }
function loadMission5() { console.log('Mission 5 loaded'); }

module.exports = {
  log,
  updateTimer,
  stopTimer,
  updateDistance,
  updateHeight,
  checkOrigin,
  checkMissionStatus,
  validateNumber,
  reset,
  loadMission1,
  loadMission2,
  loadMission3,
  loadMission4,
  loadMission5,
};