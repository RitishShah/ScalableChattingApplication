import { Request, Response } from "express";
import prisma from "../config/db.config.js";

interface GroupUsersType {
    name: string;
    group_id: string;
};

class ChatGroupUserController {
    // Add new user in group.
    static async store(req:Request, res:Response) {
        try {
            const body:GroupUsersType = req.body;
            const users = await prisma.groupUsers.create({ data: body });
            return res.status(201).json({ message:"User added in group successfully.", data: users });
        } catch (error) {
            return res.status(500).json({ message:"Something went wrong. Please try again later!" });
        }
    };

    // Get all users present in group.
    static async index(req:Request, res:Response) {
        try {
            const { group_id } = req.query;
            const users = await prisma.groupUsers.findMany({ where: { group_id: group_id as string } });
            return res.status(200).json({ message:"Group Users fetched successfully.", data: users });
        } catch (error) {
            return res.status(500).json({ message:"Something went wrong. Please try again later!" });
        }
    };
};

export default ChatGroupUserController;