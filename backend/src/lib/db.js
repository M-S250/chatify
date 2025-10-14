
import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MongoDb_URl)
        console.log("MongoDB Connected: " , conn.connection.host);
    } catch (error) {
        console.error("Error connection i mongo" , error);
        process.exit(1);
    }
}