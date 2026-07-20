import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { company } from "@/content/company";
import { legalNotice, legalStatus } from "@/content/legal";
export const metadata: Metadata = { title: "Impressum" };
export default function ImpressumPage() {
  return (
    <Container className="py-20 sm:py-28">
      <p className="text-xs font-bold tracking-[0.16em] text-[var(--primary)] uppercase">
        Status: {legalStatus}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em]">Impressum</h1>
      <p className="mt-6 max-w-3xl rounded-[var(--radius-md)] border bg-[var(--surface-muted)] p-5 leading-7">
        {legalNotice}
      </p>
      <div className="mt-10 leading-8">
        <p className="font-semibold">{company.legalName}</p>
        <p>
          {company.street}
          <br />
          {company.postalCode} {company.city}
        </p>
        <p className="mt-6">Vertreten durch: {company.responsiblePerson} (Geschäftsführer)</p>
        <p className="mt-6">
          Telefon:{" "}
          <a className="underline" href={company.phoneHref}>
            {company.phoneDisplay}
          </a>
          <br />
          Fax: {company.fax}
          <br />
          E-Mail:{" "}
          <a className="underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </p>
        <p className="mt-6">Öffnungszeiten: {company.openingHours}</p>
        <p className="mt-6">
          Handelsregister: {company.registerInfo}
          <br />
          Umsatzsteuer-Identifikationsnummer: {company.vatId}
        </p>
      </div>
    </Container>
  );
}
