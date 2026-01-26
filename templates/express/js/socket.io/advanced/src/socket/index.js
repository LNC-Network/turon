import { Server } from "socket.io";
import { registerSocketHandlers } from "./handlers.js";

export function initSocketIO(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  registerSocketHandlers(io);

  return io;
}
