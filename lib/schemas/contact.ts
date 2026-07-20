import { z } from "zod";

const optionalPhone = z.string().trim().max(50).optional().or(z.literal(""));
export const contactSchema = z.object({
  service: z.enum(["Heizung", "Wärmepumpe", "Bad & Sanitär", "Solar", "Klima", "Reparatur / Wartung", "Andere Anfrage"]),
  property: z.enum(["Einfamilienhaus", "Mehrfamilienhaus", "Wohnung", "Gewerbe", "Sonstiges"]),
  projectType: z.enum(["Neubau", "Modernisierung", "Reparatur"]),
  projectStatus: z.enum(["Erste Beratung", "Konkrete Planung", "Modernisierung geplant", "Bestehendes Problem", "Termin noch offen"]),
  timeframe: z.enum(["Zeitnah", "In den nächsten 3 Monaten", "Dieses Jahr", "Noch offen"]),
  description: z.string().trim().min(10, "Bitte beschreiben Sie Ihr Vorhaben etwas genauer.").max(2000),
  firstName: z.string().trim().min(2, "Bitte geben Sie Ihren Vornamen ein.").max(80), lastName: z.string().trim().min(2, "Bitte geben Sie Ihren Nachnamen ein.").max(80), email: z.string().trim().email("Bitte geben Sie eine gültige E-Mail-Adresse ein.").max(254), phone: optionalPhone,
  postalCode: z.string().trim().regex(/^\d{5}$/, "Bitte geben Sie eine fünfstellige PLZ ein."), city: z.string().trim().min(2, "Bitte geben Sie Ihren Ort ein.").max(100), privacyAccepted: z.literal(true, { error: "Bitte stimmen Sie der Datenschutzerklärung zu." }), companyWebsite: z.string().max(0).optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
