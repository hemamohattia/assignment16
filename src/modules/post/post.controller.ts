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
    try {
        const posts = await postService.getAllPosts();
        res.status(200).json(posts);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

router.get("/:postId", async (req: Request, res: Response) => {
    try {
        const { postId } = req.params as { postId: string };
        const post = await postService.getPostById(postId);
        res.status(200).json(post);
    } catch (err: any) {
        res.status(404).json({ message: err.message });
    }
});

router.patch("/:postId", authGuard, async (req: Request, res: Response) => {
    try {
        const { postId } = req.params as { postId: string };
        const post = await postService.updatePost(postId, (req as any).user.id, req.body);
        res.status(200).json({ message: "Post Updated", post });
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

router.delete("/:postId", authGuard, async (req: Request, res: Response) => {
    try {
        const { postId } = req.params as { postId: string };
        const result = await postService.softDeletePost(postId, (req as any).user.id);
        res.status(200).json({ message: "Post Deleted" });
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

export default router;