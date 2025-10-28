import 'dotenv/config'; // loads .env into process.env (works with "type": "module")
import nodemailer from 'nodemailer';

async function sendEmail() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Missing EMAIL_USER or EMAIL_PASS in environment');
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // true for 465, false for 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // verify connection configuration
  await transporter.verify(); // throws if auth fails

  const info = await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: 'angad.dogra@desri.com, vikas.agrawal@desri.com, agrima.jain@desri.com, arshdeep.kaur@desri.com',
    subject: 'Scheduled Email',
    text: 'Test Email from Render CRON Job',
  });

  console.log('Email sent:', info.messageId);
}

sendEmail().catch((err) => {
  console.error('Error sending email:', err);
  process.exitCode = 1;
});
