import http from "http";
import { app } from "./app.js";
import { initSocket } from "./sockets/index.js";
import { logger } from "./lib/logger.js";

const port = process.env.PORT || 3000;
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

server.listen(port, () => {
  logger.info(`Server listening on http://localhost:${port}`);
});