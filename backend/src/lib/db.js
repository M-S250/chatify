
import mongoose from "mongoose"
import { ENV } from "./env.js";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(ENV.MongoDb_URl)
        console.log("MongoDB Connected: " , conn.connection.host);
    } catch (error) {
        console.error("Error connection i mongo" , error);
        process.exit(1);
    }
}