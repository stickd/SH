import { Resend } from "resend";
import { contactEmailTemplate } from "@/lib/email/contact-email-template";
import type { ContactInput } from "@/lib/schemas/contact";

export async function sendContactRequest(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_FORM_TO;
  const from = process.env.CONTACT_FORM_FROM;
  if (!apiKey || !to || !from) throw new Error("CONTACT_DELIVERY_NOT_CONFIGURED");
  const { html, text } = contactEmailTemplate(data);
  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: "Neue Projektanfrage über haustechnik-rhein-ahr.de",
    html,
    text,
  });
  if (result.error) throw new Error("CONTACT_DELIVERY_FAILED");
}
