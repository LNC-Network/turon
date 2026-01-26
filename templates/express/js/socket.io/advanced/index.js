import { createServer } from "node:http";
import { app } from "./src/app.js";
import { initSocketIO } from "./src/socket/index.js";

const port = process.env.PORT || 3000;
const httpServer = createServer(app);

initSocketIO(httpServer);

httpServer.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});