import express, { type Application } from 'express';
import session from 'express-session';
import authRouter from './modules/auth/index.js';
import userRouter from './modules/user/index.js';
import postRouter from './modules/post/index.js';

const bootstrap = (app: Application) => {
    app.use(express.json());

    app.use(session({
        secret: process.env.SESSION_SECRET || 'default_secret',
        resave: false,
        saveUninitialized: true,
        cookie: { secure: false }
    }));

    app.use('/auth', authRouter);
    app.use('/user', userRouter);
    app.use('/post', postRouter);
    app.get('/post/:postId', async (req, res) => {
        res.redirect(`/post/${req.params.postId}`);
});
    app.use((req, res) => {
        res.status(404).json({ message: "Route Not Found" });
    });
};

export default bootstrap;