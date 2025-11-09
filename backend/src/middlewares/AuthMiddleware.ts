import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

const authMiddleware = (req:Request, res:Response, next:NextFunction) => {
    const authHeader = req.headers.authorization;
    console.log("authHeader", authHeader);
    if(authHeader === null || authHeader === undefined) {
        return res.status(401).json({ message: "Unauthorized User." });
    }
    
    const token = authHeader.split(" ")[1];
    console.log("token", token);
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if(err) {
            console.log(err.message);
            return res.status(401).json({ message: "Unauthorized User." });
        }
        req.user = user as AuthUser;
        next();
    });
};

export default authMiddleware;