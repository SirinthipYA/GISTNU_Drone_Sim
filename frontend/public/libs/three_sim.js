// สร้าง scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, window.innerWidth * 0.6 / window.innerHeight, 0.1, 1000); // Reduced FOV to 50 for realism
const renderer = new THREE.WebGLRenderer({ antialias: true }); // Enable antialiasing
renderer.setSize(window.innerWidth * 0.6, window.innerHeight);
renderer.shadowMap.enabled = true; // Enable shadows
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Soft shadows for realism
document.getElementById("threejsCanvas").appendChild(renderer.domElement);

// Add lighting
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8); // Sun-like light
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 1024;
directionalLight.shadow.mapSize.height = 1024;
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0x404040, 0.5); // Soft ambient light
scene.add(ambientLight);

// Add ground plane
const groundGeometry = new THREE.PlaneGeometry(20, 20);
const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.8 }); // Concrete-like ground
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2; // Lie flat on XZ plane
ground.receiveShadow = true;
scene.add(ground);

// สร้างโดรน 3D (ออกแบบให้เหมือนโดรนจริงมากขึ้น)
const drone = new THREE.Group(); // ใช้ Group เพื่อรวมส่วนประกอบของโดรน
drone.castShadow = true;
scene.add(drone);

// ตัวโดรน (ทรงสี่เหลี่ยมผืนผ้าพร้อมขอบมน)
const bodyGeometry = new THREE.BoxGeometry(0.5, 0.1, 0.5, 2, 2, 2); // ขนาดใหญ่ขึ้นเล็กน้อย
const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.3, roughness: 0.5 }); // สีเทาเข้ม
const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
body.castShadow = true;
body.receiveShadow = true;
drone.add(body);

// เพิ่มแขนสี่แขนสำหรับใบพัด
const armGeometry = new THREE.BoxGeometry(0.4, 0.05, 0.05); // แขนยาว
const armMaterial = new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.4, roughness: 0.6 });
const arms = [];
const armPositions = [
  { x: 0.3, z: 0.3, rotY: Math.PI / 4 }, // มุมขวาบน
  { x: -0.3, z: 0.3, rotY: -Math.PI / 4 }, // มุมซ้ายบน
  { x: 0.3, z: -0.3, rotY: -Math.PI / 4 }, // มุมขวาล่าง
  { x: -0.3, z: -0.3, rotY: Math.PI / 4 } // มุมซ้ายล่าง
];
armPositions.forEach(pos => {
  const arm = new THREE.Mesh(armGeometry, armMaterial);
  arm.position.set(pos.x, 0.05, pos.z);
  arm.rotation.y = pos.rotY; // หมุนแขนให้เป็นแนวทแยง
  arm.castShadow = true;
  drone.add(arm);
  arms.push(arm);
});

// เพิ่มใบพัดสี่ใบ (ทรงกลมบางพร้อมความโปร่งใสเล็กน้อย)
const propellerGeometry = new THREE.CylinderGeometry(0.12, 0.12, 0.01, 16); // ใบพัดใหญ่ขึ้น
const propellerMaterial = new THREE.MeshStandardMaterial({ color: 0x000000, transparent: true, opacity: 0.8 });
const propellers = [];
const propellerPositions = [
  { x: 0.5, z: 0.5 }, // ปลายแขนขวาบน
  { x: -0.5, z: 0.5 }, // ปลายแขนซ้ายบน
  { x: 0.5, z: -0.5 }, // ปลายแขนขวาล่าง
  { x: -0.5, z: -0.5 } // ปลายแขนซ้ายล่าง
];
propellerPositions.forEach(pos => {
  const propeller = new THREE.Mesh(propellerGeometry, propellerMaterial);
  propeller.position.set(pos.x, 0.08, pos.z); // วางใบพัดด้านบนของแขน
  propeller.castShadow = true;
  drone.add(propeller);
  propellers.push(propeller);
});

// เพิ่มขาตั้ง (landing gear) สี่ขา
const legGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.15, 8); // ขายาวและบาง
const legMaterial = new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.4, roughness: 0.6 });
const legs = [];
const legPositions = [
  { x: 0.35, z: 0.35 }, // มุมขวาบน
  { x: -0.35, z: 0.35 }, // มุมซ้ายบน
  { x: 0.35, z: -0.35 }, // มุมขวาล่าง
  { x: -0.35, z: -0.35 } // มุมซ้ายล่าง
];
legPositions.forEach(pos => {
  const leg = new THREE.Mesh(legGeometry, legMaterial);
  leg.position.set(pos.x, -0.1, pos.z); // วางขาตั้งใต้ตัวโดรน
  leg.castShadow = true;
  drone.add(leg);
  legs.push(leg);
});

// เพิ่มกล้อง/เซ็นเซอร์ด้านล่าง
const sensorGeometry = new THREE.SphereGeometry(0.06, 16, 16); // ทรงกลมใหญ่ขึ้นเล็กน้อย
const sensorMaterial = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.5, roughness: 0.4 });
const sensor = new THREE.Mesh(sensorGeometry, sensorMaterial);
sensor.position.set(0, -0.1, 0); // ใต้ตัวโดรน
sensor.castShadow = true;
drone.add(sensor);

camera.position.set(0, 5, 10); // Higher and farther for clear view
camera.lookAt(0, 0, 0); // Point at origin
let angle = 0;

// ฟังก์ชันจำลองการบิน
function moveForward(distance) {
  const rad = THREE.MathUtils.degToRad(angle);
  drone.position.x += Math.sin(rad) * distance / 50;
  drone.position.z += Math.cos(rad) * distance / 50; // z corresponds to simulator's y
  drone.rotation.y = -rad; // หมุนรอบแกน Y เพื่อให้ทิศทางของโดรนสอดคล้อง
  camera.lookAt(drone.position); // Camera follows drone
  renderer.render(scene, camera);
}

function turnLeft(deg) {
  angle = (angle - deg) % 360;
  if (angle < 0) angle += 360; // Normalize angle to 0-360
  drone.rotation.y = THREE.MathUtils.degToRad(-angle); // หมุนรอบแกน Y
  camera.lookAt(drone.position); // Camera follows drone
  renderer.render(scene, camera);
}

function turnRight(deg) {
  angle = (angle + deg) % 360;
  drone.rotation.y = THREE.MathUtils.degToRad(-angle); // หมุนรอบแกน Y
  camera.lookAt(drone.position); // Camera follows drone
  renderer.render(scene, camera);
}

// กด Enter เพื่อสั่งให้ Blockly รันคำสั่ง
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const code = Blockly.JavaScript.workspaceToCode(workspace);
    try {
      eval(code);
    } catch (err) {
      console.error("Run error:", err);
    }
  }
});

// Initial render
renderer.render(scene, camera);