import { NextRequest, NextResponse } from "next/server";
import { sendContactRequest } from "@/lib/email/send-contact-request";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/schemas/contact";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 16_000;
const genericError = { success: false, message: "Die Anfrage konnte nicht gesendet werden." };

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return NextResponse.json(genericError, { status: 415 });
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return NextResponse.json(genericError, { status: 413 });
  let raw: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES)
      return NextResponse.json(genericError, { status: 413 });
    raw = JSON.parse(body);
  } catch {
    return NextResponse.json(genericError, { status: 400 });
  }
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success)
    return NextResponse.json(
      { success: false, message: "Bitte prüfen Sie Ihre Angaben." },
      { status: 400 },
    );
  if (parsed.data.companyWebsite) return NextResponse.json({ success: true });
  try {
    const limit = await checkRateLimit(getClientIp(request));
    if (!limit.allowed)
      return NextResponse.json(
        { success: false, message: "Bitte versuchen Sie es später erneut." },
        { status: 429 },
      );
    await sendContactRequest(parsed.data);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === "CONTACT_DELIVERY_NOT_CONFIGURED")
      return NextResponse.json(
        { success: false, message: "Der Versand ist derzeit nicht verfügbar." },
        { status: 503 },
      );
    return NextResponse.json(genericError, { status: 500 });
  }
}
