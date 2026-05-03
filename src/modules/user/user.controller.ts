import { Router, type Request, type Response } from 'express';
import userService from './user.service.js';
import { authGuard } from '../../middleware/auth.middleware.js';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/profile", authGuard, async (req: Request, res: Response) => {
    try {
        const user = await userService.findUserById((req as any).user.id);
        return res.status(200).json({ message: "Done", user });
    } catch {
        return res.status(404).json({ message: "User not found" });
    }
});

router.patch("/update", authGuard, upload.single('profileImage'), async (req: Request, res: Response) => {
    try {
        const user = await userService.updateProfile((req as any).user.id, req.body, req.file);
        return res.status(200).json({ message: "Updated", user });
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
});

router.delete("/delete", authGuard, async (req: Request, res: Response) => {
    try {
        await userService.softDelete((req as any).user.id);
        return res.status(200).json({ message: "Account deleted" });
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
});

export default router;