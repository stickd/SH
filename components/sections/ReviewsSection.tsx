import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/content/reviews";

function Stars({ rating }: Readonly<{ rating: number }>) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={16}
          className={index < rating ? "fill-[#e2a92e] text-[#e2a92e]" : "text-[var(--border)]"}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const average =
    Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10;
  return (
    <section id="referenzen" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Kundenstimmen"
          title="Was unsere Kundinnen und Kunden sagen"
          text="Ein Auszug aus Rückmeldungen zu abgeschlossenen und laufenden Projekten."
        />
        <div className="mt-6 flex items-center gap-3">
          <Stars rating={Math.round(average)} />
          <span className="text-sm font-semibold text-[var(--foreground-muted)]">
            {average.toString().replace(".", ",")} / 5 · {reviews.length} Bewertungen
          </span>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <figure
              key={review.author}
              className="flex h-full flex-col rounded-[var(--radius-lg)] border bg-[var(--background)] p-6"
            >
              <Stars rating={review.rating} />
              <blockquote className="mt-4 grow leading-7 text-[var(--foreground)]">
                {review.text}
              </blockquote>
              <figcaption className="mt-6 text-sm font-bold">{review.author}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
