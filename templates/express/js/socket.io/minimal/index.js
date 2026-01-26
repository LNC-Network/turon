import 'dotenv/config';
import { createServer } from "node:http";
import { Server } from "socket.io";
import express from "express";
import cors from "cors";

const app = express();
const httpServer = createServer(app);
const port = process.env.PORT || 3000;

app.use(cors());

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("ping", () => {
    console.log("Ping received from " + socket.id);
    socket.emit("pong");
  });
});

app.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

httpServer.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});