import { Router, type Request, type Response } from 'express';
import authService from './auth.service.js';
import { addFCM } from '../../common/services/fcm-token.service.js';

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
    try {
        const result = await authService.register(req.body);
        return res.status(201).json({ message: "Registered Successfully", result });
    } catch (err: any) {
        return res.status(400).json({ message: err.message });
    }
});

router.post("/login", async (req: Request, res: Response) => {
    try {
        const result = await authService.login(req.body);
        if ((req as any).session) (req as any).session.user = result.user;
        if (req.body.fcmToken) await addFCM(result.user.id.toString(), req.body.fcmToken);
        return res.status(200).json({ message: "Login Successfully", token: result.token });
    } catch (err: any) {
        return res.status(401).json({ message: err.message });
    }
});

router.post("/logout", async (req: Request, res: Response) => {
    const session = (req as any).session;
    if (session) {
        session.destroy((err: any) => {
            if (err) return res.status(500).json({ message: "Logout failed" });
            res.clearCookie('connect.sid');
            return res.status(200).json({ message: "Logged out successfully" });
        });
    } else {
        return res.status(200).json({ message: "Already logged out" });
    }
});

export default router;