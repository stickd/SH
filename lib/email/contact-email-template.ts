import type { ContactInput } from "@/lib/schemas/contact";

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ??
      character,
  );
const row = (label: string, value: string) =>
  `<tr><td style="padding:8px 16px 8px 0;color:#5f6865;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 0;color:#18201f">${escapeHtml(value || "–")}</td></tr>`;

export function contactEmailTemplate(data: ContactInput) {
  const receivedAt = new Intl.DateTimeFormat("de-DE", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Berlin",
  }).format(new Date());
  const rows = [
    ["Leistung", data.service],
    ["Objekt", data.property],
    ["Vorhaben", data.projectType],
    ["Projektstatus", data.projectStatus],
    ["Zeitraum", data.timeframe],
    ["Beschreibung", data.description],
    ["Name", `${data.firstName} ${data.lastName}`],
    ["E-Mail", data.email],
    ["Telefon", data.phone ?? ""],
    ["PLZ", data.postalCode],
    ["Ort", data.city],
    ["Eingegangen", receivedAt],
  ] as const;
  return {
    html: `<!doctype html><html lang="de"><body style="margin:0;background:#f4f1eb;font-family:Arial,sans-serif"><main style="max-width:680px;margin:32px auto;background:#fff;padding:32px"><h1 style="font-size:24px;color:#14201f">Neue Projektanfrage</h1><table style="width:100%;border-collapse:collapse">${rows.map(([label, value]) => row(label, value)).join("")}</table></main></body></html>`,
    text: rows.map(([label, value]) => `${label}: ${value || "–"}`).join("\n"),
  };
}
