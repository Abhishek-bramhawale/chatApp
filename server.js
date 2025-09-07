const express = require("express");
const { Server } = require("socket.io");
const path = require("path");

const app = express();

// Serve static files (for frontend)
app.use(express.static(path.join(__dirname, "public")));

// Start Express server and attach Socket.IO
const server = app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

const io = new Server(server);

// Socket.IO logic
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // Listen for chat messages
  socket.on("chat-message", (data) => {
    console.log(`Message from ${socket.id}:`, data);
    // Broadcast to all clients
    io.emit("chat-message", { id: socket.id, message: data });
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
