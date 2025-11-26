// backend/src/routes/drone.routes.js
const express = require('express');
const router = express.Router();
const droneController = require('../controllers/drone.controller');

router.get('/', droneController.serveInterface);
router.post('/run', droneController.runProgram);
router.post('/reset', droneController.resetDrone);
router.get('/mission/:id', droneController.loadMission);

module.exports = router;