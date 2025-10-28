import nodedmailer from "nodemailer";

async function sendEmail(){
    const transporter = nodedmailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "angad.dogra@desri.com",
        subject: "Scheduled Email",
        text: "This is a text email from a CRON Job",
    });

    console.log("Email Sent: ", info.messageId);
}

sendEmail().catch(console.error);