import { io, Socket } from "socket.io-client";
import Env from "./env";

let socket: Socket;

const getSocket = ():Socket => {
    if(!socket) {
        socket = io(Env.BACKEND_URL, { autoConnect: false });
    }
    return socket;
};

export default getSocket;

// Here we implemented Singleton Design Pattern.