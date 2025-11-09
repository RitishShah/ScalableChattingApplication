import express, { Application, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import setupSocket from "./socket.js";
import { createAdapter } from "@socket.io/redis-streams-adapter";
import redis from "./config/redis.config.js";
import { instrument } from "@socket.io/admin-ui";
import { startMessageConsumer } from "./config/kafka.config.js";

const app: Application = express();
const PORT = process.env.PORT || 7000;

const server = createServer(app);
const io = new Server(server, { 
  cors: { 
    origin:["http://localhost:3000", "https://admin.socket.io"],
    credentials: true
  }, 
  adapter: createAdapter(redis)
});

instrument(io, { auth: false, mode: "development" });

setupSocket(io)
export { io };

startMessageConsumer();

import UserRoutes from "./routes/UserRoutes.js";

// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  return res.send("It's working 🙌");
});

//Routes
app.use("/api", UserRoutes);

server.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));