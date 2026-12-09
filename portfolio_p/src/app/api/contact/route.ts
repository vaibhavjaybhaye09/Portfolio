import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      message?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email) || email.length > 180) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json(
        { ok: false, error: "Please enter a message (5–5000 characters)." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "");
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);

    if (!smtpUser || !smtpPass || !toEmail) {
      return NextResponse.json(
        {
          ok: false,
          error: "SMTP is not configured on the server. Check .env.local settings.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    await transporter.sendMail({
      from: `"Vaibhav Portfolio Contact" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `Portfolio Inquiry from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #F3E8FF; border-radius: 14px; overflow: hidden; background: #F6F6F4;">
          <div style="background: #7C3AED; color: #FFE01B; padding: 18px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New Portfolio Contact Message</h2>
          </div>
          <div style="padding: 22px 24px; background: #FFFFFF; color: #241C15;">
            <p style="margin: 0 0 8px;"><strong>From:</strong> ${safeName}</p>
            <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #7C3AED;">${safeEmail}</a></p>
            <div style="background: #F3E8FF; border-left: 4px solid #7C3AED; padding: 14px 16px; border-radius: 6px; line-height: 1.6;">
              ${safeMessage}
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Your message has been delivered to Vaibhav's inbox!",
    });
  } catch (err) {
    console.error("Contact SMTP send error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send email right now. Please try emailing directly.",
      },
      { status: 500 }
    );
  }
}
