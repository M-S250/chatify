
import express from "express";
import path from 'path';


import authRoutes  from "./route/auth.route.js";
import messageRoutes  from "./route/message.routes.js";
import { connectDB } from "./lib/db.js";
import { ENV } from "./lib/env.js";


const app = express();
const __dirname = path.resolve();


const Port = ENV.Port || 3000;

app.use(express.json())

app.use("/api/auth" , authRoutes)
app.use("/api/message" , messageRoutes)

if(ENV.Node_Env === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("/*src", (_,res) => {
        res.sendFile(path.join(__dirname , "../frontend","dist","index.html"))
    })
}

app.listen(Port , ()=> {
    console.log("Server running on port server: " + Port)
    connectDB();
})
