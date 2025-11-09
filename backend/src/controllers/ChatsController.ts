import { Request, Response } from "express";
import prisma from "../config/db.config.js";

class ChatsController {
    static async index(req: Request, res: Response) {
        const { id } = req.params;
        const chats = await prisma.chats.findMany({ where: {group_id: id} });
        return res.status(200).json({message: "Chats fetched successfully.", data: chats});
    };
};

export default ChatsController;