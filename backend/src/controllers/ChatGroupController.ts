import { Request, Response } from "express";
import prisma from "../config/db.config.js";

class ChatGroupController {
    //Create Chat Group
    static async store(req:Request, res:Response) {
        try {
            const body = req.body;
            const user = req.user;
            await prisma.chatGroup.create({ data: { title: body?.title, passcode: body?.passcode, user_id: user.id } });
            return res.status(201).json({ message: "Chat Group created successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Something went wrong. Please try again." });
        }
    };

    //Get All Chat Groups of a User
    static async index(req:Request, res:Response) {
        try {
            const user = req.user;
            const groups = await prisma.chatGroup.findMany({ where: { user_id: user.id }, orderBy: { created_at: "desc" } });
            return res.status(200).json({ data: groups });
        } catch (error) {
            return res.status(500).json({ message: "Something went wrong. Please try again." });
        }
    };

    //Get a particular Chat Group of a User
    static async show(req:Request, res:Response) {
        try {
            const { id } = req.params;
            if(!id) return res.status(404).json({ message: "Id is not present." });
            const group = await prisma.chatGroup.findUnique({ where: { id: id } });
            return res.status(200).json({ data: group });
        } catch (error) {
            return res.status(500).json({ message: "Something went wrong. Please try again." });
        }
    };

    //Update a particular Chat Group of a User
    static async update(req:Request, res:Response) {
        try {
            const { id } = req.params;
            const body = req.body;
            if(!id) return res.status(404).json({ message: "Id is not present." });
            await prisma.chatGroup.update({ data: body, where: { id: id } });
            return res.status(200).json({ message: "Chat Group updated successfully." });
        } catch (error) {
            return res.status(500).json({ message: "Something went wrong. Please try again." });
        }
    };

    //Delete a particular Chat Group of a User
    static async destroy(req:Request, res:Response) {
        try {
            const { id } = req.params;
            if(!id) return res.status(404).json({ message: "Id is not present." });
            await prisma.chatGroup.delete({ where: { id: id } });
            return res.status(200).json({ message: "Chat Group deleted successfully." });
        } catch (error) {
            return res.status(500).json({ message: "Something went wrong. Please try again." });
        }
    };
};

export default ChatGroupController;