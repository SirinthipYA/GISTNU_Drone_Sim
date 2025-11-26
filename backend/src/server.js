// backend/src/server.js
const app = require('./app/app'); // เปลี่ยนจาก './app' เป็น './app/app'
const { PORT } = require('./config');

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});