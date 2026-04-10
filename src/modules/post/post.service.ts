import { PostModel } from './post.model.js';

export class PostService {
    public createPost = async (data: any, authorId: string) => {
        return await PostModel.create({ ...data, author: authorId });
    }

    public getAllPosts = async () => {
        return await PostModel.find().populate('author', 'userName email');
    }
}

export default new PostService();