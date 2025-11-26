// backend/src/services/drone.service.js
const DroneSimulator = require('../models/DroneSimulator');
const { log, reset, loadMission1, loadMission2, loadMission3, loadMission4, loadMission5 } = require('../utils/utils');

class DroneService {
  constructor() {
    this.simulator = new DroneSimulator();
  }

  async runCode(code) {
    try {
      eval(code); // Security note: Consider safer alternatives
      return { message: 'Code executed successfully', state: this.simulator };
    } catch (error) {
      log(`Error: ${error.message}`);
      throw error;
    }
  }

  async reset() {
    reset();
    return { message: 'System reset successfully', state: this.simulator };
  }

  async loadMission(missionId) {
    const missions = {
      '1': loadMission1,
      '2': loadMission2,
      '3': loadMission3,
      '4': loadMission4,
      '5': loadMission5,
    };

    const mission = missions[missionId];
    if (!mission) {
      throw new Error('Invalid mission ID');
    }

    mission();
    return { mission: `Mission ${missionId} loaded`, state: this.simulator };
  }
}

module.exports = new DroneService();