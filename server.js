const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

const users = [];

wss.on("connection", (ws) => {
  console.log("Yangi foydalanuvchi ulandi");
  users.push(localStorage.getItem("name"));
  localStorage.setItem("users", JSON.stringify(users));
  ws.on("message", (message) => {
    // Hamma userlarga yuborish
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("Foydalanuvchi chiqib ketdi");
  });
});

console.log("Server ishga tushdi: ws://localhost:8080");

// npm init -y   Server Ishga Tushdi
// npm install ws
// node server.js

