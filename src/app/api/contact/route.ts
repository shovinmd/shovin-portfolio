import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted form fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, inquiryType } = parsed.data;

    // Optional webhook / email provider hook (e.g. Resend / Formspree)
    // Configure CONTACT_WEBHOOK_URL in Vercel Environment Variables to forward messages.
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Message delivery service returned an error. Please email directly.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${name}! Your ${inquiryType} inquiry ("${subject}") was received. Replies go to ${email}.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
