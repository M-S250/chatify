
import express from "express";

const router = express.Router();


router.get("/signup" , (res, req) => {
    res.send("Signup endpoint")
})

router.get("/login" , (req,res) => {
    res.send("Login endPoint")
})

router.get("/logout" , (req, res) => {
    res.send("Logout endpoint")
})


export default router