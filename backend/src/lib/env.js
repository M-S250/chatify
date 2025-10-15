

import "dotenv/config"

export const ENV = {
    Port: process.env.Port,
    MongoDb_URl: process.env.MongoDb_URl,
    Node_Env: process.env.Node_Env,
    JWT_Secret: process.env.JWT_Secret,
    Resend_Api_key:process.env.Resend_Api_key,
    Email_From:process.env.Email_From,
    Email_From_Name:process.env.Email_From_Name,
    Client_Url:process.env.Client_Url
}
