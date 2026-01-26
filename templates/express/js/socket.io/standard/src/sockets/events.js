import { logger } from "../lib/logger.js";

export const handleConnection = (socket) => {
  logger.info(`[socket] User connected: ${socket.id}`);

  socket.on("ping", () => {
    logger.info(`[socket] Ping from ${socket.id}`);
    socket.emit("pong", { message: "pong" });
  });

  socket.on("disconnect", () => {
    logger.info(`[socket] User disconnected: ${socket.id}`);
  });
};
