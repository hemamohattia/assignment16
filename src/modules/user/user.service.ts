import { UserModel } from "./user.model.js";
import { uploadFile } from "../../utils/s3.utils.js";

export class UserService {
    public findUserById = async (id: string) => {
        return await UserModel.findById(id).select("-password");
    };

    public updateProfile = async (id: string, data: any, file?: Express.Multer.File) => {
        if (file) {
            data.profileImage = await uploadFile(file, 'profiles');
        }
        return await UserModel.findByIdAndUpdate(id, data, { new: true }).select("-password");
    };

    public softDelete = async (id: string) => {
        return await UserModel.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() });
    };
}

export default new UserService();