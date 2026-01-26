import type { Server, Socket } from "socket.io";

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket: Socket) => {
    // eslint-disable-next-line no-console
    console.log(`Socket connected: ${socket.id}`);

    socket.on("ping", () => {
      socket.emit("pong");
    });
  });
}
