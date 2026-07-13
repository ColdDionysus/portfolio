import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getGmailCredentials } from "@/lib/db/settings";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  honeypot?: string;
  captchaA?: number;
  captchaB?: number;
  captchaAnswer?: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(payload: ContactPayload): string | null {
  if (payload.honeypot) return "Spam detected.";

  const { name, email, message, captchaA, captchaB, captchaAnswer } = payload;

  if (!name || name.trim().length < 2) return "Please enter your name.";
  if (!email || !EMAIL_RE.test(email.trim())) return "Please enter a valid email address.";
  if (!message || message.trim().length < 10) return "Please enter a message (at least 10 characters).";

  if (
    typeof captchaA !== "number" ||
    typeof captchaB !== "number" ||
    typeof captchaAnswer !== "number" ||
    captchaA + captchaB !== captchaAnswer
  ) {
    return "That doesn't look right — please check the sum and try again.";
  }

  return null;
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const validationError = validate(payload);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const { name, email, company, message } = payload;

  const credentials = await getGmailCredentials();
  if (!credentials) {
    console.error("Contact form: Gmail credentials are not configured in /admin/settings.");
    return NextResponse.json(
      { error: "Email is not configured yet. Please try again later." },
      { status: 500 }
    );
  }
  const { user: gmailUser, appPassword: gmailAppPassword } = credentials;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `New portfolio message from ${name}${company ? ` (${company})` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (err) {
    console.error("Failed to send contact email", err);
    return NextResponse.json({ error: "Failed to send message. Please try again later." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
