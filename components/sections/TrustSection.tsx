import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { companyClaims } from "@/content/company";

export function TrustSection() {
  const items = [
    "Persönliche Beratung",
    "Planung und Modernisierung",
    "Heizung, Sanitär und Klima aus einer Hand",
    companyClaims.longevity,
  ];
  return (
    <section className="border-b bg-white py-7">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm font-semibold">
              <span className="grid size-6 place-items-center rounded-full bg-[#d8e8e5] text-[var(--primary)]">
                <Check size={14} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
