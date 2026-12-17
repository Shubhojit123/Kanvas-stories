import { NextResponse } from "next/server";
import { BrevoClient } from "@getbrevo/brevo";

interface InquirePayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  eventType?: string;
  hearAboutUs?: string;
  eventDate?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildInquiryEmailHtml(fields: {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  hearAboutUs: string;
  eventDate: string;
  message: string;
}): string {
  const { fullName, email, phone, eventType, hearAboutUs, eventDate, message } =
    fields;
  const cleanPhoneDigits = phone.replace(/[^\d]/g, "");

  const rows: { label: string; valueHtml: string }[] = [
    { label: "Client Name", valueHtml: escapeHtml(fullName) },
    {
      label: "Mobile Phone",
      valueHtml: `<a href="tel:${escapeHtml(phone)}" style="color:#1d1d1b;text-decoration:none;border-bottom:1px solid #dac6b0;">${escapeHtml(phone)}</a>`,
    },
    {
      label: "Email",
      valueHtml: email
        ? `<a href="mailto:${escapeHtml(email)}" style="color:#1d1d1b;text-decoration:none;border-bottom:1px solid #dac6b0;">${escapeHtml(email)}</a>`
        : `<span style="color:#8a8178;font-style:italic;">Not provided</span>`,
    },
    { label: "Event Type", valueHtml: escapeHtml(eventType) },
    {
      label: "Event Date",
      valueHtml: eventDate
        ? escapeHtml(eventDate)
        : `<span style="color:#8a8178;">Not specified</span>`,
    },
    {
      label: "Heard About Us",
      valueHtml: hearAboutUs
        ? escapeHtml(hearAboutUs)
        : `<span style="color:#8a8178;">Not specified</span>`,
    },
  ];

  const rowsHtml = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #ebe3d6;width:36%;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#6e655f;">
          ${row.label}
        </td>
        <td style="padding:12px 0;border-bottom:1px solid #ebe3d6;vertical-align:top;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:22px;color:#1d1d1b;">
          ${row.valueHtml}
        </td>
      </tr>`
    )
    .join("");

  return `
  <!DOCTYPE html>
  <html lang="en">
    <body style="margin:0;padding:0;background-color:#f4f1ec;font-family:Arial,Helvetica,sans-serif;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f1ec;padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border:1px solid #dac6b0;">
              <!-- Header -->
              <tr>
                <td style="background-color:#000000;padding:36px 32px;text-align:center;">
                  <div style="font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:2px;color:#ffffff;text-transform:uppercase;">
                    Kanvas Stories
                  </div>
                  <div style="margin-top:8px;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:3px;color:#dac6b0;text-transform:uppercase;">
                    Capturing Moments, Crafting Memories
                  </div>
                </td>
              </tr>

              <!-- Title Intro -->
              <tr>
                <td style="padding:32px 36px 16px 36px;text-align:center;">
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:2.6px;color:#8a735c;text-transform:uppercase;">
                    New Website Inquiry
                  </div>
                  <h1 style="margin:10px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:normal;letter-spacing:1.5px;text-transform:uppercase;color:#000000;">
                    ${escapeHtml(fullName)}
                  </h1>
                  <div style="width:60px;height:1px;background-color:#dac6b0;margin:18px auto 0 auto;"></div>
                </td>
              </tr>

              <!-- Details Table -->
              <tr>
                <td style="padding:8px 36px 24px 36px;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                    ${rowsHtml}
                  </table>
                </td>
              </tr>

              <!-- Message Block -->
              <tr>
                <td style="padding:0 36px 32px 36px;">
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#6e655f;margin-bottom:8px;">
                    Message
                  </div>
                  <div style="background-color:#f9f6f1;border-left:3px solid #dac6b0;padding:16px 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:24px;color:#26211e;">
                    ${escapeHtml(message).replace(/\n/g, "<br/>")}
                  </div>
                </td>
              </tr>

              <!-- Action Button -->
              ${
                cleanPhoneDigits
                  ? `
              <tr>
                <td style="padding:0 36px 36px 36px;text-align:center;">
                  <a href="https://wa.me/${cleanPhoneDigits}" target="_blank" style="display:inline-block;padding:12px 28px;border:1px solid #000000;background-color:#000000;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;text-decoration:none;">
                    Message on WhatsApp
                  </a>
                </td>
              </tr>`
                  : ""
              }

              <!-- Footer -->
              <tr>
                <td style="background-color:#000000;padding:20px 32px;text-align:center;border-top:1px solid #26211e;">
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#999999;">
                    Kanvas Stories &middot; Jodhpur, India
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquirePayload;
    const firstName = (body.firstName ?? "").trim();
    const lastName = (body.lastName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const eventType = (body.eventType ?? "").trim();
    const hearAboutUs = (body.hearAboutUs ?? "").trim();
    const eventDate = (body.eventDate ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!firstName || !lastName || !phone || !eventType || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY || process.env.BRAVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName =
      process.env.BREVO_SENDER_NAME || "Global Computer Institute";
    const toEmail = process.env.BREVO_TO_EMAIL || "dskshubhomessho@gmail.com";

    if (!apiKey || !senderEmail) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const fullName = `${firstName} ${lastName}`.trim();
    const client = new BrevoClient({ apiKey });

    await client.transactionalEmails.sendTransacEmail({
      sender: {
        email: senderEmail,
        name: senderName,
      },
      to: [{ email: toEmail }],
      replyTo: email ? { email, name: fullName } : undefined,
      subject: `New Wedding Inquiry from ${fullName}`,
      htmlContent: buildInquiryEmailHtml({
        fullName,
        email,
        phone,
        eventType,
        hearAboutUs,
        eventDate,
        message,
      }),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Brevo inquiry error:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry email." },
      { status: 500 }
    );
  }
}
