// backend/src/app/app.js
const express = require('express');
const path = require('path');
const droneRoutes = require('../routes/drone.routes');

const app = express();

app.use(express.static(path.join(__dirname, '../../public')));
app.use('/node_modules/three', express.static(path.join(__dirname, '../../node_modules/three')));
app.use(express.json());
app.use('/api/drone', droneRoutes);

app.use((req, res) => {
  res.status(404).send('Not Found');
});

module.exports = app;