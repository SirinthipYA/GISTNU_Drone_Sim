const DroneSimulator = require('../models/DroneSimulator');

describe('DroneSimulator', () => {
  let simulator;

  beforeEach(() => {
    simulator = new DroneSimulator();
  });

  test('should initialize with correct default values', () => {
    expect(simulator.x).toBe(0);
    expect(simulator.y).toBe(0);
    expect(simulator.z).toBe(0);
    expect(simulator.angle).toBe(0);
    expect(simulator.flying).toBe(false);
    expect(simulator.batteryLevel).toBe(100);
  });

  test('should takeoff correctly', () => {
    expect(simulator.takeoff()).toBe(true);
    expect(simulator.flying).toBe(true);
    expect(simulator.z).toBe(10);
    expect(simulator.batteryLevel).toBeLessThan(100);
  });

  test('should not takeoff if already flying', () => {
    simulator.takeoff();
    expect(simulator.takeoff()).toBe(false);
  });

  test('should move forward correctly', () => {
    simulator.takeoff();
    simulator.moveForward(50);
    expect(simulator.y).toBeLessThan(0);
    expect(simulator.totalDistance).toBeGreaterThan(0);
  });

  test('should reset correctly', () => {
    simulator.takeoff();
    simulator.moveForward(50);
    simulator.reset();
    expect(simulator.x).toBe(0);
    expect(simulator.y).toBe(0);
    expect(simulator.z).toBe(0);
    expect(simulator.flying).toBe(false);
    expect(simulator.batteryLevel).toBe(100);
  });
});