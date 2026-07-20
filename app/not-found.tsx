import Link from "next/link";
import { Container } from "@/components/ui/Container";
export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="text-sm font-bold tracking-[0.16em] text-[var(--primary)] uppercase">404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em]">Seite nicht gefunden</h1>
      <p className="mt-5 text-lg text-[var(--foreground-muted)]">
        Die gewünschte Seite ist nicht verfügbar.
      </p>
      <Link className="mt-8 inline-block font-bold text-[var(--primary)] underline" href="/">
        Zur Startseite
      </Link>
    </Container>
  );
}
