// backend/src/models/DroneSimulator.js
class DroneSimulator {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.angle = 0;
    this.path = [[this.x, this.y, this.z]];
    this.flying = false;
    this.totalDistance = 0;
    this.batteryLevel = 100;
    console.log('DroneSimulator: Initialized');
  }

  moveForward(distance) {
    if (this.flying) {
      const rad = this.angle * Math.PI / 180;
      const oldX = this.x;
      const oldY = this.y;
      this.x += distance * Math.sin(rad);
      this.y -= distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      const deltaX = this.x - oldX;
      const deltaY = this.y - oldY;
      this.totalDistance += Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      console.log(`Simulated: Moved forward ${distance} cm, Battery: ${this.batteryLevel.toFixed(1)}%`);
    }
  }

  moveBackward(distance) {
    if (this.flying) {
      const rad = this.angle * Math.PI / 180;
      const oldX = this.x;
      const oldY = this.y;
      this.x -= distance * Math.sin(rad);
      this.y += distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      const deltaX = this.x - oldX;
      const deltaY = this.y - oldY;
      this.totalDistance += Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      console.log(`Simulated: Moved backward ${distance} cm, Battery: ${this.batteryLevel.toFixed(1)}%`);
    }
  }

  moveUp(distance) {
    if (this.flying) {
      const oldZ = this.z;
      this.z += distance;
      this.path.push([this.x, this.y, this.z]);
      const deltaZ = this.z - oldZ;
      this.totalDistance += Math.sqrt(deltaZ * deltaZ);
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      console.log(`Simulated: Moved up ${distance} cm, Battery: ${this.batteryLevel.toFixed(1)}%`);
    }
  }

  moveDown(distance) {
    if (this.flying) {
      if (this.z - distance >= 0) {
        const oldZ = this.z;
        this.z -= distance;
        this.path.push([this.x, this.y, this.z]);
        const deltaZ = this.z - oldZ;
        this.totalDistance += Math.sqrt(deltaZ * deltaZ);
        this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
        console.log(`Simulated: Moved down ${distance} cm, Battery: ${this.batteryLevel.toFixed(1)}%`);
      } else {
        console.log("Cannot move down, already on the ground");
      }
    }
  }

  rotateLeft(degree) {
    this.angle = (this.angle - degree) % 360;
    this.batteryLevel = Math.max(0, this.batteryLevel - degree * 0.005);
    console.log(`Simulated: Rotated left ${degree} degrees, Battery: ${this.batteryLevel.toFixed(1)}%`);
  }

  rotateRight(degree) {
    this.angle = (this.angle + degree) % 360;
    this.batteryLevel = Math.max(0, this.batteryLevel - degree * 0.005);
    console.log(`Simulated: Rotated right ${degree} degrees, Battery: ${this.batteryLevel.toFixed(1)}%`);
  }

  moveForwardLeft(distance) {
    if (this.flying) {
      const rad = (this.angle - 45) * Math.PI / 180;
      const oldX = this.x;
      const oldY = this.y;
      this.x += distance * Math.sin(rad);
      this.y -= distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      const deltaX = this.x - oldX;
      const deltaY = this.y - oldY;
      this.totalDistance += Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      console.log(`Simulated: Moved forward-left ${distance} cm, Battery: ${this.batteryLevel.toFixed(1)}%`);
    }
  }

  moveForwardRight(distance) {
    if (this.flying) {
      const rad = (this.angle + 45) * Math.PI / 180;
      const oldX = this.x;
      const oldY = this.y;
      this.x += distance * Math.sin(rad);
      this.y -= distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      const deltaX = this.x - oldX;
      const deltaY = this.y - oldY;
      this.totalDistance += Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      console.log(`Simulated: Moved forward-right ${distance} cm, Battery: ${this.batteryLevel.toFixed(1)}%`);
    }
  }

  flip() {
    if (this.flying) {
      this.angle = (this.angle + 360) % 360;
      this.batteryLevel = Math.max(0, this.batteryLevel - 0.5);
      console.log(`Simulated: Flipped, Battery: ${this.batteryLevel.toFixed(1)}%`);
    } else {
      console.log("Not flying");
    }
  }

  takeoff() {
    if (!this.flying) {
      this.flying = true;
      this.z = 10;
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += 10;
      this.batteryLevel = Math.max(0, this.batteryLevel - 0.5);
      console.log(`Simulated: Took off, Battery: ${this.batteryLevel.toFixed(1)}%`);
      return true;
    }
    return false;
  }

  land() {
    if (this.flying) {
      this.flying = false;
      this.z = 0;
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += this.z;
      this.batteryLevel = Math.max(0, this.batteryLevel - 0.5);
      console.log(`Simulated: Landed, Battery: ${this.batteryLevel.toFixed(1)}%`);
      return true;
    }
    return false;
  }

  reset() {
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.angle = 0;
    this.path = [[this.x, this.y, this.z]];
    this.flying = false;
    this.totalDistance = 0;
    this.batteryLevel = 100;
    console.log('System reset, Battery: 100%');
  }
}

module.exports = DroneSimulator;