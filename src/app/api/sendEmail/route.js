import nodemailer from "nodemailer";
import twilio from "twilio";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

const smsClient =
  process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
    ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    : null;

export async function POST(request) {
  try {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    if (
      !smsClient ||
      !process.env.TWILIO_FROM_NUMBER ||
      !process.env.SMS_TO_NUMBER
    ) {
      return NextResponse.json(
        { error: "SMS service is not configured." },
        { status: 500 }
      );
    }

    const { fullName, email, phone, subject, message } = await request.json();

    if (!fullName || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const mailOptions = {
      from: process.env.GMAIL_USER,
      replyTo: email,
      to: process.env.CONTACT_TO_EMAIL || process.env.GMAIL_USER,
      subject: `New Contact Form Submission: ${subject}`,
      text: `Full Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\nMessage: ${message}`,
    };

    const smsBody = `New Contact Form Submission\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\nMessage: ${message}`;

    const [emailResult, smsResult] = await Promise.allSettled([
      transporter.sendMail(mailOptions),
      smsClient.messages.create({
        from: process.env.TWILIO_FROM_NUMBER,
        to: process.env.SMS_TO_NUMBER,
        body: smsBody,
      }),
    ]);

    if (emailResult.status === "rejected" || smsResult.status === "rejected") {
      console.error("Email/SMS error:", {
        email: emailResult,
        sms: smsResult,
      });
      return NextResponse.json(
        { error: "Failed to send email or SMS." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send the message." },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json(
    { error: "Method not allowed." },
    { status: 405 }
  );
}
