const express = require("express");
const { log } = require("node:console");
const { createServer } = require("node:http");
const { Server } = require("socket.io");

const app = express();
// app.use(cors());

const users = {};

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});

io.on("connection", (socket) => {
  log("a user connected");

  socket.on("updatePosition", (data) => {
    users[socket.id] = { ...data, id: socket.id };
    console.log(users);
    socket.broadcast.emit("updatePosition", users);
  });

  socket.on("mouseLeft", () => {
    socket.broadcast.emit("userLeft", { socketId: socket.id });
  });

  socket.on("disconnect", () => {
    delete users[socket.id];
    io.emit("userDisconnected", { socketId: socket.id });
    console.log("Usuario desconectado:", socket.id);
  });
});

console.log("Server is running...");
