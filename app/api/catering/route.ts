import { NextResponse } from "next/server";
import {
  type CateringFormValues,
  validateCateringValues,
  hasCateringErrors,
} from "@/lib/catering";
import { SITE_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";

const toValues = (payload: Record<string, unknown>): CateringFormValues => ({
  name: typeof payload.name === "string" ? payload.name.trim() : "",
  phone: typeof payload.phone === "string" ? payload.phone.trim() : "",
  email: typeof payload.email === "string" ? payload.email.trim() : "",
  eventDate:
    typeof payload.eventDate === "string" ? payload.eventDate.trim() : "",
  eventSize:
    typeof payload.eventSize === "string" ? payload.eventSize.trim() : "",
  message: typeof payload.message === "string" ? payload.message.trim() : "",
});

const buildEmailText = (values: CateringFormValues): string => `
New catering request

Name: ${values.name}
Phone: ${values.phone}
Email: ${values.email}
Event date: ${values.eventDate}
Event size: ${values.eventSize}

Message:
${values.message}
`.trim();

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const values = toValues(payload as Record<string, unknown>);
  const validationErrors = validateCateringValues(values);

  if (hasCateringErrors(validationErrors)) {
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields.",
        errors: validationErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CATERING_TO_EMAIL ?? SITE_CONFIG.cateringEmail;
  const fromEmail =
    process.env.CATERING_FROM_EMAIL ??
    `${SITE_CONFIG.businessName} <onboarding@resend.dev>`;

  if (!resendApiKey) {
    return NextResponse.json(
      {
        message:
          "Catering submission is not configured yet. Set RESEND_API_KEY to enable email delivery.",
      },
      { status: 503 }
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: values.email,
        subject: `New Catering Inquiry - ${values.name}`,
        text: buildEmailText(values),
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        { message: "Unable to send your request right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: SITE_CONFIG.sections.catering.successMessage },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "Unable to send your request right now. Please try again." },
      { status: 502 }
    );
  }
}

