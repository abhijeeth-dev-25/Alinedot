import mongoose from "mongoose";
import { env } from "./env.js"

const connectDB = await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
});

export default connectDB;



