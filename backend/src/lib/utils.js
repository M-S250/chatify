
import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
    const token = jwt.sign({userId} , process.env.JWT_Secret , {
        expiresIn: "7d",
    })

    res.cookies("jwt" , token , {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.Node_Env === "development" ? "false" : "true",
    })

    return token;
}