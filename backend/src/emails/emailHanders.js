import { resendClient, sender } from "../lib/resend.js"
import { createWelcomeEmailTemplate } from "./emailTemplates.js"

export const sendWelcomeEmail = async (email,name,clientUrl) => {
    const {data, error} = await resendClient.emails.send({
        from: `${sender.name} <${sender.email}>`,
        to: email,
        subject:"Welcome to Chatify",
        html: createWelcomeEmailTemplate(name , clientUrl)
    })

    if(error){
        console.error("Error sending welcome ")
    }

    console.log("welcome Email sent Good" , data);
    

}