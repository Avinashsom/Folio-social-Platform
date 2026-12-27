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

const sendEmail = async (to, otp) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.SMTP_EMAIL, // sender address
            to, // list of recipients
            subject: "Reset Password OTP", // subject line
            text: `Your OTP for resetting password is: ${otp}`, // plain text body
            html: `<p>Your OTP for resetting password is: <strong>${otp}</strong></p>`, // HTML body
        });
    } catch (error) {
        console.error("Error sending email:", error);
    }
};