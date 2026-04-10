import { type NextFunction, type Request, type Response } from "express";
import { z } from "zod";

export const validate = (schema: z.ZodObject<any, any>) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            return next();
        } catch (error: any) {
            return res.status(400).json({ 
                message: "Validation Error", 
                errors: error.errors 
            });
        }
    };
};