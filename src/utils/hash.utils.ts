import bcrypt from 'bcrypt';

export const hashPassword = (password: string) => {
    return bcrypt.hashSync(password, Number(process.env.SALT_ROUNDS));
};

export const comparePassword = (password: string, hash: string) => {
    return bcrypt.compareSync(password, hash);
};