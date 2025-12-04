// src/shared/helpers/mail.helper.js
import Mailgen from "mailgen";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const mailTransporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD,
    },
});

const mailGenerator = new Mailgen({
    theme: "default",
    product: {
        name: "Employshift",
        link: process.env.CLIENT_URL || "http://localhost:8000",
        copyright: `© ${new Date().getFullYear()} Employshift. All rights reserved.`,
    },
});

// Named export for sending email
export const sendEmail = async ({ to, subject, html }) => {
    const mailOptions = {
        from: process.env.MAIL_USERNAME,
        to,
        subject,
        html,
    };

    return mailTransporter.sendMail(mailOptions);
};

export { mailGenerator, mailTransporter };
