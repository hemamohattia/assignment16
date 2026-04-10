import { UserModel } from "./user.model.js";

export class UserService {
    public findUserById = async (id: string) => {
        return await UserModel.findById(id).select("-password");
    };

    public updateProfile = async (id: string, data: any) => {
        return await UserModel.findByIdAndUpdate(id, data, { new: true }).select("-password");
    };

    public deleteAccount = async (id: string) => {
        return await UserModel.findByIdAndDelete(id);
    };
}

export default new UserService();