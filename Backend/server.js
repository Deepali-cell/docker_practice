import { Server } from "socket.io";
import { app } from "./index.js";
import { createServer } from "http";
import { YSocketIO } from "y-socket.io/dist/server";

const port = process.env.PORT || 3000;

const httpServer = createServer(app);

// socket io setup
const io = new Server(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

// yjs setup
const ySocketIO = new YSocketIO(io);
ySocketIO.initialize();

httpServer.listen(port, () => {
  console.log("Server is working at port no : ", port);
});
