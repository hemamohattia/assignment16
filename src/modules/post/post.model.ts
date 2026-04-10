import { Schema, model, Types } from 'mongoose';

const postSchema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export const PostModel = model('Post', postSchema);