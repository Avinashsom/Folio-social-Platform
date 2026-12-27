import nodemailer from "nodemailer";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    service: "Gmail",
    port: 465,
    secure: true, // use SSL
    auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASS,
    },
});

export const sendEmail = async (to, otp) => {
    return transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to,
        subject: "Reset Password OTP",
        text: `Your OTP for resetting password is: ${otp}`,
        html: `<p>Your OTP for resetting password is: <strong>${otp}</strong></p>`,
    });
};
