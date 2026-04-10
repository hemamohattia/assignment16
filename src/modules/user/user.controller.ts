import { type Request, type Response, Router } from "express";
import userService from "./user.service.js";
import { authGuard } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/profile", authGuard, async (req: Request, res: Response) => {
    try {
        const user = await userService.findUserById((req as any).user.id);
        return res.status(200).json({ message: "Done", user });
    } catch (error: any) {
        return res.status(404).json({ message: "User not found" });
    }
});

router.patch("/update", authGuard, async (req: Request, res: Response) => {
    try {
        const user = await userService.updateProfile((req as any).user.id, req.body);
        return res.status(200).json({ message: "Updated", user });
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
});

export default router;