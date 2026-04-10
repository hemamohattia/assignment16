import { Router, type Request, type Response } from 'express';
import postService from './post.service.js';
import { authGuard } from '../../middleware/auth.middleware.js';

const router = Router();

router.post("/", authGuard, async (req: Request, res: Response) => {
    try {
        const result = await postService.createPost(req.body, (req as any).user.id);
        res.status(201).json({ message: "Post Created", result });
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

router.get("/", async (req: Request, res: Response) => {
    const posts = await postService.getAllPosts();
    res.status(200).json(posts);
});

export default router;