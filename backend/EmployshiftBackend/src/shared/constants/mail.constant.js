// src/shared/constants/mail.constant.js
import { mailGenerator } from "../helpers/mail.helper.js";

// User verification email
export const userVerificationMailBody = (name, url) => {
    const email = {
        body: {
            name,
            intro: "Welcome to EmployShift! We're very excited to have you on board.",
            action: {
                instructions: "To get started with EmployShift, please click here:",
                button: {
                    color: "#22BC66",
                    text: "Confirm your account",
                    link: url,
                },
            },
            outro: "Need help or have questions? Just reply to this email — we're always happy to help.",
        },
    };
    return mailGenerator.generate(email);
};

// User forgot password email
export const userForgotPasswordMailBody = (name, url) => {
    const email = {
        body: {
            name,
            intro: "You have requested to reset your password. Click the button below to reset your password.",
            action: {
                instructions: "To reset your password, click here:",
                button: {
                    color: "#22BC66",
                    text: "Reset your password",
                    link: url,
                },
            },
            outro: "Need help or have questions? Just reply to this email — we're always happy to help.",
        },
    };
    return mailGenerator.generate(email);
};

// Admin verification email
export const adminVerificationMailBody = (name, url) => {
    const email = {
        body: {
            name,
            intro: "Welcome to the Admin Panel! We're excited to have you on board.",
            action: {
                instructions: "To activate your admin account, please click the button below:",
                button: {
                    color: "#22BC66",
                    text: "Verify Your Account",
                    link: url,
                },
            },
            outro: "If you did not request this, please ignore this email or contact support.",
        },
    };
    return mailGenerator.generate(email);
};

// Admin forgot password email
export const adminForgotPasswordMailBody = (name, url) => {
    const email = {
        body: {
            name,
            intro: "You have requested to reset your admin password. Click the button below to reset your password.",
            action: {
                instructions: "To reset your password, click here:",
                button: {
                    color: "#22BC66",
                    text: "Reset Password",
                    link: url,
                },
            },
            outro: "If you did not request a password reset, please ignore this email or contact support.",
        },
    };
    return mailGenerator.generate(email);
};
