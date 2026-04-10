import { UserModel } from '../user/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthenticationService {
    public register = async (input: any) => {
        const { userName, email, password } = input;
        const hashedPassword = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS));
        const user = await UserModel.create({ userName, email, password: hashedPassword });
        return user;
    }

    public login = async (input: any) => {
        const { email, password } = input;
        const user = await UserModel.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new Error("Invalid credentials");
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!);
        return { token, user: { id: user._id, email: user.email } };
    }
}

export default new AuthenticationService();