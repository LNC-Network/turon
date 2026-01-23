import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { handleConnection } from "./events.js";
import { logger } from "../lib/logger.js";

export const initSocket = (httpServer: HttpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", handleConnection);

  logger.info("[socket] Socket.IO initialized");

  return io;
};
