import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db/connection.js';
import bootstrap from './app.bootstrap.js';

dotenv.config();

const app = express();

app.use(express.json());

connectDB();
bootstrap(app);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});