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
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth * 0.4 / (window.innerHeight * 0.4), 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth * 0.6, window.innerHeight * 0.5);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.getElementById("threejsCanvas").appendChild(this.renderer.domElement);

    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.screenSpacePanning = false;
    this.controls.minDistance = 0.5; // ปรับจาก 2 เป็น 0.5 เพื่อให้กล้องซูมเข้าได้ใกล้ขึ้น
    this.controls.maxDistance = 12;
    this.controls.maxPolarAngle = Math.PI / 2;

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    this.scene.add(directionalLight);

    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    this.scene.add(ambientLight);

    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.8 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    this.drone = new THREE.Group();
    this.drone.castShadow = true;
    this.scene.add(this.drone);

    const bodyGeometry = new THREE.BoxGeometry(0.196, 0.082, 0.184, 4, 4, 4); 
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xFFFFFF, 
      metalness: 0.2, 
      roughness: 0.4 
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    body.receiveShadow = true;
    body.position.y = 0.082; 
    this.drone.add(body);

    const armGeometry = new THREE.BoxGeometry(0.15, 0.02, 0.02); 
    const armMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xFFFFFF, 
      metalness: 0.2, 
      roughness: 0.4 
    });
    const arms = [];
    const armPositions = [
      { x: 0.15, z: 0.15, rotY: Math.PI / 4 },
      { x: -0.15, z: 0.15, rotY: -Math.PI / 4 },
      { x: 0.15, z: -0.15, rotY: -Math.PI / 4 },
      { x: -0.15, z: -0.15, rotY: Math.PI / 4 }
    ];
    armPositions.forEach(pos => {
      const arm = new THREE.Mesh(armGeometry, armMaterial);
      arm.position.set(pos.x, 0.07, pos.z);
      arm.rotation.y = pos.rotY;
      arm.castShadow = true;
      this.drone.add(arm);
      arms.push(arm);
    });

    const propellerBladeGeometry = new THREE.PlaneGeometry(0.15, 0.0375); 
    const propellerMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x00FF00, 
      transparent: true, 
      opacity: 0.9, 
      side: THREE.DoubleSide 
    });
    this.propellers = [];
    const propellerPositions = [
      { x: 0.15, z: 0.15 },
      { x: -0.15, z: 0.15 },
      { x: 0.15, z: -0.15 },
      { x: -0.15, z: -0.15 }
    ];
    propellerPositions.forEach(pos => {
      const propellerGroup = new THREE.Group();
      const blade1 = new THREE.Mesh(propellerBladeGeometry, propellerMaterial);
      blade1.position.set(0, 0.1, 0);
      blade1.castShadow = true;
      propellerGroup.add(blade1);
      const blade2 = new THREE.Mesh(propellerBladeGeometry, propellerMaterial);
      blade2.position.set(0, 0.1, 0);
      blade2.rotation.y = Math.PI / 2;
      blade2.castShadow = true;
      propellerGroup.add(blade2);
      propellerGroup.position.set(pos.x, 0, pos.z);
      propellerGroup.castShadow = true;
      this.drone.add(propellerGroup);
      this.propellers.push(propellerGroup);
    });

    const guardGeometry = new THREE.TorusGeometry(0.13, 0.01, 8, 32); 
    const guardMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xFF0000, 
      metalness: 0.2, 
      roughness: 0.4 
    });
    propellerPositions.forEach(pos => {
      const guard = new THREE.Mesh(guardGeometry, guardMaterial);
      guard.position.set(pos.x, 0.09, pos.z);
      guard.rotation.x = Math.PI / 2; 
      guard.castShadow = true;
      this.drone.add(guard);
    });

    const legGeometry = new THREE.CylinderGeometry(0.01, 0.01, 0.08, 8); 
    const legMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x0000FF, 
      metalness: 0.2, 
      roughness: 0.4 
    });
    const legs = [];
    const legPositions = [
      { x: 0.15, z: 0.15 },
      { x: -0.15, z: 0.15 },
      { x: 0.15, z: -0.15 },
      { x: -0.15, z: -0.15 }
    ];
    legPositions.forEach(pos => {
      const leg = new THREE.Mesh(legGeometry, legMaterial);
      leg.position.set(pos.x, 0.03, pos.z);
      leg.castShadow = true;
      this.drone.add(leg);
      legs.push(leg);
    });

    const cameraGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.01, 16); 
    const cameraMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xC0C0C0, 
      metalness: 0.7, 
      roughness: 0.1 
    });
    const bottomCamera = new THREE.Mesh(cameraGeometry, cameraMaterial);
    bottomCamera.position.set(0, 0.03, 0);
    bottomCamera.rotation.x = Math.PI / 2; 
    bottomCamera.castShadow = true;
    this.drone.add(bottomCamera);

    this.pathGeometry = new THREE.BufferGeometry();
    this.pathMaterial = new THREE.LineBasicMaterial({ color: 0xffff00 });
    this.pathLine = new THREE.Line(this.pathGeometry, this.pathMaterial);
    this.scene.add(this.pathLine);

    this.camera.position.set(0, 5, 8); // ปรับจาก (0, 7, 12) เป็น (0, 5, 8) เพื่อเริ่มใกล้ขึ้น
    this.controls.target.set(0, 0, 0);
    this.controls.update();

    const grid = new THREE.GridHelper(20, 20);
    this.scene.add(grid);

    this.scene.background = new THREE.Color(0x87ceeb);

    this.animate();
    console.log('DroneSimulator: Initialized');
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    this.controls.update();
    this.camera.lookAt(this.drone.position);
    if (this.flying) {
      this.propellers.forEach(propeller => {
        propeller.rotation.y += 0.2;
      });
    }
    this.renderer.render(this.scene, this.camera);
  }

  render() {
    const positions = new Float32Array(this.path.length * 3);
    this.path.forEach(([x, y, z], i) => {
      positions[i * 3] = x / 50;
      positions[i * 3 + 1] = z / 50;
      positions[i * 3 + 2] = y / 50;
    });
    this.pathGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.pathGeometry.attributes.position.needsUpdate = true;
    this.drone.position.set(this.x / 50, this.z / 50, this.y / 50);
  }

  startReadingBattery() {
    this.batteryLevel = 100;
    updateBattery();
    log("โหมดจำลอง: แบตเตอรี่ 100%");
  }

  moveForward(distance) {
    if (this.flying) {
      const rad = this.angle * Math.PI / 180;
      this.x += distance * Math.sin(rad);
      this.y += distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      this.drone.rotation.y = -rad;
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: เดินหน้า ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  moveBackward(distance) {
    if (this.flying) {
      const rad = this.angle * Math.PI / 180;
      this.x -= distance * Math.sin(rad);
      this.y -= distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      this.drone.rotation.y = -rad + Math.PI;
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: ถอยหลัง ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  moveUp(distance) {
    if (this.flying) {
      this.z += distance;
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      updateHeight();
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: บินขึ้น ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  moveDown(distance) {
    if (this.flying) {
      if (this.z - distance >= 0) {
        this.z -= distance;
        this.path.push([this.x, this.y, this.z]);
        this.totalDistance += distance;
        updateHeight();
        updateDistance();
        this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
        updateBattery();
        log(`จำลอง: บินลง ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
        this.render();
      } else {
        log("ไม่สามารถบินลงได้ อยู่ที่พื้นแล้ว");
      }
    }
  }

  rotateLeft(degree) {
    this.angle = (this.angle - degree) % 360;
    if (this.angle < 0) this.angle += 360;
    this.drone.rotation.y = THREE.MathUtils.degToRad(-this.angle);
    this.batteryLevel = Math.max(0, this.batteryLevel - degree * 0.005);
    updateBattery();
    log(`จำลอง: หมุนซ้าย ${degree} องศา, แบต: ${this.batteryLevel.toFixed(1)}%`);
    this.render();
  }

  rotateRight(degree) {
    this.angle = (this.angle + degree) % 360;
    this.drone.rotation.y = THREE.MathUtils.degToRad(-this.angle);
    this.batteryLevel = Math.max(0, this.batteryLevel - degree * 0.005);
    updateBattery();
    log(`จำลอง: หมุนขวา ${degree} องศา, แบต: ${this.batteryLevel.toFixed(1)}%`);
    this.render();
  }

  moveForwardLeft(distance) {
    if (this.flying) {
      const rad = (this.angle - 45) * Math.PI / 180;
      this.x += distance * Math.sin(rad);
      this.y += distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      this.drone.rotation.y = -rad;
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: เดินหน้าซ้าย ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  moveForwardRight(distance) {
    if (this.flying) {
      const rad = (this.angle + 45) * Math.PI / 180;
      this.x += distance * Math.sin(rad);
      this.y += distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      this.drone.rotation.y = -rad;
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: เดินหน้าขวา ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  moveBackwardLeft(distance) {
    if (this.flying) {
      const rad = (this.angle + 135) * Math.PI / 180;
      this.x += distance * Math.sin(rad);
      this.y += distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      this.drone.rotation.y = -rad;
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: ถอยหลังซ้าย ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  moveBackwardRight(distance) {
    if (this.flying) {
      const rad = (this.angle - 135) * Math.PI / 180;
      this.x += distance * Math.sin(rad);
      this.y += distance * Math.cos(rad);
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += distance;
      this.drone.rotation.y = -rad;
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - distance * 0.01);
      updateBattery();
      log(`จำลอง: ถอยหลังขวา ${distance} ซม., แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    }
  }

  flip() {
    if (this.flying) {
      this.angle = (this.angle + 360) % 360;
      this.drone.rotation.y = THREE.MathUtils.degToRad(-this.angle);
      this.batteryLevel = Math.max(0, this.batteryLevel - 0.5);
      updateBattery();
      log(`จำลอง: ตีลังกา, แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
    } else {
      log("ยังไม่ได้บิน");
    }
  }

  takeoff() {
    if (!this.flying) {
      this.flying = true;
      this.z = 10;
      this.path.push([this.x, this.y, this.z]);
      this.totalDistance += 10;
      startTime = Date.now();
      updateTimer();
      updateHeight();
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - 0.5);
      updateBattery();
      log(`จำลอง: เริ่มบิน, แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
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
      elapsedTime += (Date.now() - startTime) / 1000;
      startTime = null;
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      updateHeight();
      updateDistance();
      this.batteryLevel = Math.max(0, this.batteryLevel - 0.5);
      updateBattery();
      log(`จำลอง: ลงจอด, แบต: ${this.batteryLevel.toFixed(1)}%`);
      this.render();
      return true;
    }
    return false;
  }

  reset() {
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.angle = 0;
    this.drone.rotation.y = 0;
    this.path = [[this.x, this.y, this.z]];
    this.flying = false;
    this.totalDistance = 0;
    this.batteryLevel = 100;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    startTime = null;
    elapsedTime = 0;
    updateHeight();
    updateDistance();
    updateBattery();
    log('ระบบรีเซ็ต, แบต: 100%');
    this.render();
  }
}

const simulator = new DroneSimulator();
let startTime = null;
let elapsedTime = 0;
let timerInterval = null;

function updateBattery() {
  const batteryBar = document.getElementById('batteryBar');
  const batteryText = document.getElementById('batteryText');
  
  if (!batteryBar || !batteryText) {
    console.warn('updateBattery: batteryBar or batteryText element not found');
    return;
  }

  const level = Math.max(0, Math.min(100, simulator.batteryLevel));
  batteryBar.style.width = `${level}%`;
  batteryText.textContent = `${level.toFixed(1)}%`;

  batteryBar.classList.remove('high', 'low', 'critical');
  
  if (level > 30) {
    batteryBar.classList.add('high');
  } else if (level > 10) {
    batteryBar.classList.add('low');
  } else {
    batteryBar.classList.add('critical');
  }
}

window.simulator = simulator;
console.log('simulator.js: window.simulator assigned');