import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const kind = typeof body.kind === "string" ? body.kind.trim() : "contact";
    const fields = Array.isArray(body.fields) ? body.fields : [];

    for (const field of fields) {
      const val = typeof field?.value === "string" ? field.value.trim() : "";
      if (field?.required && !val) {
        return NextResponse.json(
          { error: `${field?.label || "Required field"} cannot be empty.` },
          { status: 400 }
        );
      }
      if (field?.type === "email" && val && !EMAIL_RE.test(val)) {
        return NextResponse.json(
          { error: "Please enter a valid email address." },
          { status: 400 }
        );
      }
    }

    const messageMap: Record<string, string> = {
      contact: "Message sent. We usually reply within one business day.",
      demo: "Demo request received. We will confirm by email.",
      partner: "Application received. We will be in touch within two business days.",
    };

    return NextResponse.json({
      ok: true,
      kind,
      message: messageMap[kind] || "Thanks! We will get back to you shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your request right now." },
      { status: 500 }
    );
  }
}
