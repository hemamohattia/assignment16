import { Schema, model } from "mongoose";

const userSchema = new Schema({
    userName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age: { type: Number },
    gender: { type: String, enum: ["male", "female"], default: "male" }
}, { timestamps: true });

export const UserModel = model("User", userSchema);