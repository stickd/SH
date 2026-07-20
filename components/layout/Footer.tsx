import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { company } from "@/content/company";

export function Footer() {
  return (
    <footer className="bg-[var(--dark)] py-14 text-white">
      <Container className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold">Haustechnik Rhein-Ahr</p>
          <p className="mt-4 max-w-sm leading-7 text-[#bdc8c5]">
            Ihr Meisterbetrieb für Heizung, Sanitär und Klima aus Remagen – Haustechnik aus einer
            Hand.
          </p>
        </div>
        <address className="leading-7 text-[#bdc8c5] not-italic">
          {company.street}
          <br />
          {company.postalCode} {company.city}
          <br />
          <a href={company.phoneHref} className="text-white">
            {company.phoneDisplay}
          </a>
          <br />
          <a href={`mailto:${company.email}`} className="text-white">
            {company.email}
          </a>
        </address>
        <div className="grid content-start gap-3 text-[#bdc8c5]">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <p className="mt-4 text-sm">© {new Date().getFullYear()} Hesseler-Hammoudi GmbH</p>
        </div>
      </Container>
    </footer>
  );
}
