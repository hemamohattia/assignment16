import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const uri = process.env.DB_URL; 
        
        if (!uri) {
            console.error("Database URL is missing in .env");
            return;
        }

        await mongoose.connect(uri);
        console.log("Database Connected Successfully ✅");
    } catch (error) {
        console.error("Database connection failed ❌", error);
    }
};