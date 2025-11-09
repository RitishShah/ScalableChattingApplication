import { Server, Socket } from "socket.io";
import { produceMessage } from "./config/kafka.config.js";

interface CustomSocket extends Socket{ room?:string };

const setupSocket = (io: Server) => {
    // Middleware
    io.use((socket:CustomSocket, next) => {
        const room = socket.handshake.auth.room || socket.handshake.headers.room;
        if(!room) {
            return next(new Error("No room exist with this id."));
        }
        socket.room = room;
        next();
    });
    io.on("connection", (socket:CustomSocket) => {
        console.log("The socket connected..", socket.id);

        // Join the requested room.
        socket.join(socket.room);

        socket.on("message", async (data) => {
            console.log("Backend Side - Server side message: ", data);
            // socket.broadcast.emit("message", data);
            // await prisma.chats.create({ data: data });
            await produceMessage(data);
            socket.to(socket.room).emit("message", data);
            console.log("Message Produced to Kafka Broker.");
        });

        socket.on("disconnected", () => {
            console.log("User disconnected from socket..", socket.id);
        });
    });
};

export default setupSocket;

//    Socket Events:
// 1) socket.emit: It sends msg to one target socket. It is usually used when client socket send msg to Server socket.
// 2) socket.broadcast.emit: It sends msg to all connected client sockets except the sender's client socket.
// 3) io.emit: It sends msg to all connected sockets including the sender's client socket.
// 4) io.use: It is a middleware that get executed for every incoming socket.
// 5) io.to("room").emit: It will emit msg to all connected client sockets including the sender's client socket presented only in room.