import { createServer } from "node:http";
import { app } from "./app.js";
import { initSocketIO } from "./socket/index.js";

const port = process.env.PORT || 3000;

const server = createServer(app);

initSocketIO(server);

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${port}`);
});