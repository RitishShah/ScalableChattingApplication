import { Router } from "express";
import AuthController from "../controllers/AuthController.js";
import authMiddleware from "../middlewares/AuthMiddleware.js";
import ChatGroupController from "../controllers/ChatGroupController.js";
import ChatGroupUserController from "../controllers/ChatGroupUserController.js";
import ChatsController from "../controllers/ChatsController.js";
const router = Router();

router.post("/auth/login", AuthController.login); // Login

router.post("/chat-group", authMiddleware, ChatGroupController.store); //Create Chat Group of a User
router.get("/chat-group", authMiddleware, ChatGroupController.index); //Get all Chat Groups of a User
router.get("/chat-group/:id", ChatGroupController.show); //Get a single Chat Group of a User
router.put("/chat-group/:id", authMiddleware, ChatGroupController.update); //Update a Chat Group of a User
router.delete("/chat-group/:id", authMiddleware, ChatGroupController.destroy); //Delete a Chat Group of a User

router.post("/chat-group-users", authMiddleware, ChatGroupUserController.store); //Add User in Group
router.get("/chat-group-users", ChatGroupUserController.index); //Get all users of a Group

router.get("/chats/:id", authMiddleware, ChatsController.index); // Get all chats of a Group

export default router;