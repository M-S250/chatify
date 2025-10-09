
import express from "express";
import dotenv from "dotenv";
import path from 'path';


import authRoutes  from "./route/auth.route.js";
import messageRoutes  from "./route/message.routes.js";

dotenv.config();

const app = express();
const __dirname = path.resolve();


const Port = process.env.Port || 3000;

app.use("/api/auth" , authRoutes)
app.use("/api/message" , messageRoutes)

if(process.env.Node_Env === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("/*src", (_,res) => {
        res.sendFile(path.join(__dirname , "../frontend","dist","index.html"))
    })
}

app.listen(Port , ()=> console.log("Server running on port server: " + Port));

