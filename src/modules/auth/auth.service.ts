import { UserModel } from '../user/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthenticationService {
public register = async (input: any) => {
    const { userName, email, password, age, gender } = input;
    const exists = await UserModel.findOne({ email });
    if (exists) throw new Error("Email already exists");
    const hashedPassword = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS));
    const user = await UserModel.create({ userName, email, password: hashedPassword, age, gender });
    return user;
}
    public login = async (input: any) => {
        const { email, password } = input;
        const user = await UserModel.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new Error("Invalid credentials");
        }
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '7d' });
        return { token, user: { id: user._id, email: user.email, role: user.role } };
    }
}

export default new AuthenticationService();