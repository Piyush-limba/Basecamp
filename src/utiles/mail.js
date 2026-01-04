import Mailgen from "mailgen";
import nodemailer from "nodemailer"

const sendEmail=async(options)=>{
const mailGenenator=new Mailgen({
    theme:'default',
    product:{
        name:"Task Manager",
        link:"http://taskmanger.com"
    }
})

const emailTextual=mailGenenator.generatePlaintext(options.mailgenContent);
const emailHtml=mailGenenator.generate(options.mailgenContent)

const transportor=nodemailer.createTransport({
    host:process.env.MAILTRAP_SMTP_HOST,
    port:process.env.MAILTRAP_SMTP_PORT,
    auth:{
        user:process.env.MAILTRAP_SMTP_USERNAME,
        pass:process.env.MAILTRAP_SMTP_PASSWORD
    }

})

const mail={
    from:"test123@gmail.com",
    to: options.email,
    subject: options.subject,
    html: emailHtml,
    text:emailTextual
}

try {
    await transportor.sendMail(mail)
} catch (error) {
    console.log("email service provider failed, make sure to provide correct creditenial")
    console.log("error ",error)
}
}

const emailVerificationMailGen=(username,verificationUrl)=>
{
  return {
    body:{
        name:username,
        intro:"Welcome to our App! we are excited to have you on board " ,
        action:{
            instructions: 'To verify your email please click on the following button',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'verify email',
                link: verificationUrl
            }
        },
        outro:'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }
  }
}

const forgotPasswordMailGen=(username,passwordResetUrl)=>{
  return {
    body:{
        name:username,
        intro:"We got request to reset the password of your account" ,
        action:{
            instructions: 'To reset your password please click on the following button',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'Reset Password',
                link: passwordResetUrl
            }
        },
        outro:'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }
  }
}

export{emailVerificationMailGen,forgotPasswordMailGen,sendEmail}