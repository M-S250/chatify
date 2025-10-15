
import { Resend } from "resend"
import { ENV } from "./env.js";


export const resendClient = new Resend(ENV.Resend_Api_key);

export const sender = {
    email:ENV.Email_From,
    name:ENV.Email_From_Name
}