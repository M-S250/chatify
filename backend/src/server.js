
import express from "express"
import dotenv from "dotenv";

import authRoutes  from "./route/auth.route";
import messageRoutes  from "./route/message.routes";

dotenv.config();

const app = express();

const Port = process.env.Port || 3000;

app.use("/api/auth" , authRoutes)
app.use("/api/message" , messageRoutes)

app.listen(Port , ()=> console.log("Server running on port server: " + Port));

