import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import { registerSocketHandlers } from "./handlers.js";

export function initSocketIO(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  registerSocketHandlers(io);

  return io;
}
