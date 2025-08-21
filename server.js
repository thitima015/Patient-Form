// ติดตั้งก่อน: npm install express socket.io
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }  // dev mode: เปิดให้ทุกที่เข้าถึง
});

io.on("connection", (socket) => {
  console.log("🟢 มี client เชื่อมต่อ:", socket.id);

  // ฟัง event จาก Patient
  socket.on("updateForm", (data) => {
    console.log("✍️ Patient กำลังกรอก:", data);
    // ส่งต่อไปยัง staff ทุกคน
    io.emit("formUpdated", data);
  });

  socket.on("submitForm", (data) => {
    console.log("✅ Patient ส่งฟอร์ม:", data);
    // แจ้ง staff ว่าส่งแล้ว
    io.emit("formSubmitted", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 client ออกจากระบบ:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
