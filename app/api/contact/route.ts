import { NextRequest, NextResponse } from "next/server";
import { sendContactRequest, type ContactAttachment } from "@/lib/email/send-contact-request";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/schemas/contact";
export const runtime = "nodejs";
const MAX_BODY_BYTES = 6_000_000; const genericError = { success: false, message: "Die Anfrage konnte nicht gesendet werden." };
function getClientIp(request: NextRequest) { const forwarded = request.headers.get("x-forwarded-for"); return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"; }
export async function POST(request: NextRequest) {
  const type = request.headers.get("content-type") ?? ""; const length = Number(request.headers.get("content-length") ?? 0);
  if (!type.includes("multipart/form-data") || length > MAX_BODY_BYTES) return NextResponse.json(genericError, { status: 415 });
  try {
    const form = await request.formData(); const parsed = contactSchema.safeParse(JSON.parse(String(form.get("data") ?? "{}")));
    if (!parsed.success) return NextResponse.json({ success: false, message: "Bitte prüfen Sie Ihre Angaben." }, { status: 400 });
    if (parsed.data.companyWebsite) return NextResponse.json({ success: true });
    const limit = await checkRateLimit(getClientIp(request)); if (!limit.allowed) return NextResponse.json({ success: false, message: "Bitte versuchen Sie es später erneut." }, { status: 429 });
    const photos = form.getAll("photos").filter((item): item is File => item instanceof File).slice(0, 3);
    if (photos.some((photo) => photo.size > 1_500_000 || !photo.type.startsWith("image/"))) return NextResponse.json({ success:false, message:"Bitte laden Sie höchstens drei Bilder bis jeweils 1,5 MB hoch." }, { status:400 });
    const attachments: ContactAttachment[] = await Promise.all(photos.map(async (photo) => ({ filename: photo.name, content: Buffer.from(await photo.arrayBuffer()) })));
    await sendContactRequest(parsed.data, attachments); return NextResponse.json({ success: true });
  } catch (error) { if (error instanceof Error && error.message === "CONTACT_DELIVERY_NOT_CONFIGURED") return NextResponse.json({ success:false, message:"Der Versand ist derzeit nicht verfügbar." }, { status:503 }); return NextResponse.json(genericError, { status:500 }); }
}
