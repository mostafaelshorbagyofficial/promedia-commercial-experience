import { NextResponse } from "next/server";

interface InquiryPayload {
  company: string;
  contactPerson: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  locale?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    const company = (body.company || "").trim();
    const contactPerson = (body.contactPerson || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const service = (body.service || "").trim();
    const description = (body.description || "").trim();

    const errors: Record<string, string> = {};
    if (company.length < 2) errors.company = "Company or brand name is required.";
    if (contactPerson.length < 2) errors.contactPerson = "Contact person name is required.";
    if (!EMAIL_REGEX.test(email)) errors.email = "A valid email address is required.";
    if (phone.length < 7) errors.phone = "A valid phone number is required.";
    if (!service) errors.service = "Please select a required service.";
    if (description.length < 15) {
      errors.description = "Please provide at least 15 characters describing your campaign or brief.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { delivered: false, configured: true, errors, message: "Validation failed." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "me@elhagan.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "ProMedia Inquiries <onboarding@resend.dev>";
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[ProMedia Inquiry] ${company} — ${service}`,
          text: [
            `New Commercial Inquiry — ProMedia`,
            `Company / Brand: ${company}`,
            `Contact Person: ${contactPerson}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Required Service: ${service}`,
            ``,
            `Project Brief:`,
            description,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            delivered: false,
            configured: true,
            message: "Email delivery service returned an error. Please use direct WhatsApp or email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        configured: true,
        channel: "resend",
        message: "Inquiry delivered to ProMedia.",
      });
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "promedia-commercial-experience",
          timestamp: new Date().toISOString(),
          company,
          contactPerson,
          email,
          phone,
          service,
          description,
        }),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          {
            delivered: false,
            configured: true,
            message: "Webhook delivery failed. Please use direct WhatsApp or email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        configured: true,
        channel: "webhook",
        message: "Inquiry delivered to ProMedia.",
      });
    }

    // Transparently report that no server-side mail/webhook credentials are configured yet.
    // Never fake a successful email delivery.
    return NextResponse.json(
      {
        delivered: false,
        configured: false,
        message:
          "Inquiry validated, but automated server email delivery (RESEND_API_KEY or CONTACT_WEBHOOK_URL) is not configured in this environment. Use the direct WhatsApp or Email dispatch buttons below.",
      },
      { status: 202 }
    );
  } catch {
    return NextResponse.json(
      { delivered: false, configured: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
