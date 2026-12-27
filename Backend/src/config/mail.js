import nodemailer from "nodemailer";
import "dotenv/config";

const email = process.env.SMTP_EMAIL?.trim();
const password = process.env.SMTP_PASS?.trim();

if (!email || !password) {
    throw new Error(
        "Missing SMTP credentials. Check SMTP_EMAIL and SMTP_PASS in .env"
    );
}

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: email,
        pass: password,
    },
});

export const sendEmail = async (to, otp) => {
    try {
        const info = await transporter.sendMail({
            from: email,
            to,
            subject: "Reset Password OTP",
            text: `Your OTP for resetting your password is: ${otp}`,
            html: `<p>Your OTP for resetting your password is: <strong>${otp}</strong></p>`,
        });

        console.log("Email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending email:", error.message);
        throw error;
    }
};

export default transporter;