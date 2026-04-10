import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authGuard = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(" ")[1] : null;

    if (!token && !(req as any).session?.user) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    try {
        if (token) {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
            (req as any).user = decoded; 
            return next();
        }
        
        if ((req as any).session?.user) {
            (req as any).user = (req as any).session.user;
            return next();
        }
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};