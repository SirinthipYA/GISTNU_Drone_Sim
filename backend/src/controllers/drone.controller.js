// backend/src/controllers/drone.controller.js
const path = require('path');
const droneService = require('../services/drone.service');

class DroneController {
  serveInterface(req, res) {
    res.sendFile(path.join(__dirname, '../../public/index.html'));
  }

  async runProgram(req, res) {
    try {
      const { code } = req.body;
      const result = await droneService.runCode(code);
      res.json({ success: true, ...result });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async resetDrone(req, res) {
    try {
      const result = await droneService.reset();
      res.json({ success: true, ...result });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async loadMission(req, res) {
    try {
      const missionId = req.params.id;
      const result = await droneService.loadMission(missionId);
      res.json({ success: true, ...result });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = new DroneController();