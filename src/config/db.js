import mongoose from "mongoose";
import { env } from "./env.js"

async function connectDB () {
    await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
    })
    console.log("MongoDB connected");
}; 

export default connectDB;



