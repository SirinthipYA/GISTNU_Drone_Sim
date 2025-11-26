# gistnu-template-react
template react for gistnu

# 🐳 Docker Compose Usage Guide

This guide provides step-by-step instructions for running, testing, and deploying services using various `docker-compose` files in this project.

---

## 🟢 ขั้นตอนที่ 1: เริ่มต้น

เริ่มต้นด้วยไฟล์หลัก docker-compose.yml

```bash
docker-compose up
```

หรือรันไฟล์หลัก พร้อมกับ SonarQube โดยใช้ตัวแปรจากไฟล์ .env

```bash
docker-compose -f docker-compose.yml --env-file .env -f docker-compose.sonarqube.yml up -d
```

---

## 🛡️ ขั้นตอนที่ 2: เริ่ม Sonarscan

รันSonarscan

```bash
docker-compose --env-file .env -f docker-compose.sonarqube.yml up -d
```

---


## 🔎 ขั้นตอนที่ 3: สแกนหาช่องโหว่และล้างคอนเทนเนอร์

รันเครื่องมือสแกนหาช่องโหว่ และลบคอนเทนเนอร์ออกเมื่อรันเสร็จ

```bash
docker compose --env-file .env.local -f docker-compose-scan.yml up
docker compose -f docker-compose-scan.yml down --remove-orphans
```

---

## 🧪 ขั้นตอนที่ 4: รัน OWASP Dependency Check

รันการตรวจสอบ Dependency ของ OWASP และล้างหลังใช้งานเสร็จ

```bash
docker compose -f docker-compose-owasp.yml up
docker compose -f docker-compose-owasp.yml down
```

---

## 🚀 ขั้นตอนที่ 5: เริ่มบริการสำหรับโปรดักชัน

สร้างและรันบริการสำหรับระบบโปรดักชัน

```bash
docker-compose -f docker-compose.prod.yml up --build
```

---

## 🛑 ขั้นตอนที่ 6: หยุดบริการโปรดักชัน

หยุดบริการในระบบโปรดักชัน

```bash
docker-compose -f docker-compose.prod.yml down
```

---

## 📜 ขั้นตอนที่ 7: ดู Log ของโปรดักชัน

### Frontend Logs

```bash
docker-compose -f docker-compose.prod.yml logs -f frontend
```

### Backend Logs

```bash
docker-compose -f docker-compose.prod.yml logs -f backend
```

---

## 📁 Notes

- ตรวจสอบให้แน่ใจว่าไฟล์ .env และ .env.local มีอยู่และกำหนดค่าไว้ถูกต้อง
- ใช้ -d เพื่อรันในโหมดเบื้องหลัง (detached mode)
- ใช้ --build เมื่อคุณต้องการสร้างอิมเมจใหม่ก่อนเริ่มต้น
- ใช้ --remove-orphans เพื่อล้างคอนเทนเนอร์ที่ไม่ใช้งานออก
