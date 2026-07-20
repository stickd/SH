export type Service = {
  slug: "heizung" | "waermepumpen" | "bad-sanitaer" | "klimatechnik" | "wartung";
  title: string;
  shortDescription: string;
  intro: string;
  features: string[];
  suitableFor: string[];
  image: string;
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "heizung",
    title: "Heizung & Wärmetechnik",
    shortDescription:
      "Planung, Konstruktion und Modernisierung effizienter Heiz- und Kühlsysteme für Neubau und Altbau.",
    intro:
      "Wir planen mit Ihnen gemeinsam Ihren Neubau oder die Sanierung Ihres Altbaus und optimieren bestehende Heiz- und Kühlsysteme auf eine deutlich bessere Energieeffizienz.",
    features: [
      "Planung und Konstruktion",
      "Neubau und Altbausanierung",
      "Öl-, Gas- und Hybridsysteme",
      "Optimierung bestehender Anlagen",
    ],
    suitableFor: ["Neubau", "Altbausanierung", "Modernisierung"],
    image: "/images/services/heating-placeholder.webp",
    seoTitle: "Heizung & Wärmetechnik in Remagen",
    seoDescription:
      "Heizung planen, modernisieren und optimieren lassen – Haustechnik Rhein-Ahr, Meisterbetrieb in Remagen.",
  },
  {
    slug: "waermepumpen",
    title: "Wärmepumpen & erneuerbare Energien",
    shortDescription:
      "Moderne Heizanlagen auf Basis erneuerbarer Energien – wir begleiten auch Förderung und Anträge.",
    intro:
      "Eine Wärmepumpe muss zu Gebäude und Bedarf passen. Wir beraten Sie zu einer nachhaltigen Lösung, planen die Umsetzung und begleiten die formelle Abwicklung inklusive Förderanträgen (KfW / BAFA).",
    features: [
      "Persönliche Beratung",
      "Auslegung und Planung",
      "Fachgerechte Installation",
      "Begleitung bei KfW-/BAFA-Förderung",
    ],
    suitableFor: ["Neue Heizlösung", "Modernisierung", "Neubau"],
    image: "/images/services/heat-pump-placeholder.webp",
    seoTitle: "Wärmepumpen & Förderung in Remagen",
    seoDescription:
      "Wärmepumpe planen, fördern und fachgerecht umsetzen lassen – Haustechnik Rhein-Ahr in Remagen.",
  },
  {
    slug: "bad-sanitaer",
    title: "Badsanierung & Sanitär",
    shortDescription:
      "Ihr Bad aus einer Hand – Sanitär, Fliesen, Trockenbau und Malerarbeiten inklusive.",
    intro:
      "Wir sanieren Ihr Badezimmer aus einer Hand: Sanitäre Einrichtung inklusive Fliesen-, Trockenbau- und Malerarbeiten. Auch den Umbau zu einem barrierefreien WC begleiten wir – inklusive Unterstützung bei der Abwicklung mit Ihrer Krankenkasse.",
    features: [
      "Komplette Badsanierung aus einer Hand",
      "Fliesen-, Trockenbau- und Malerarbeiten",
      "Barrierefreie / behindertengerechte Bäder",
      "Begleitung bei Krankenkassen-Anträgen",
    ],
    suitableFor: ["Badmodernisierung", "Barrierefreier Umbau", "Neubau"],
    image: "/images/services/bathroom-placeholder.webp",
    seoTitle: "Badsanierung & Sanitär in Remagen",
    seoDescription:
      "Bad sanieren aus einer Hand – inkl. Fliesen, Trockenbau und barrierefreiem Umbau. Haustechnik Rhein-Ahr in Remagen.",
  },
  {
    slug: "klimatechnik",
    title: "Klimatechnik",
    shortDescription: "Angenehmes Raumklima und bedarfsoptimierte Kühlung für Wohnen und Gewerbe.",
    intro:
      "Ein gutes Raumklima ist mehr als Temperatur. Wir beraten, planen und installieren zeitgemäße Klimalösungen für Wohnräume und Gewerbeeinheiten – bedarfsoptimiert und effizient.",
    features: ["Beratung und Planung", "Installation", "Bedarfsoptimierte Systeme", "Wartung"],
    suitableFor: ["Wohnräume", "Gewerbe", "Modernisierung"],
    image: "/images/services/climate-placeholder.webp",
    seoTitle: "Klimatechnik in Remagen",
    seoDescription:
      "Klimatechnik für angenehmes Raumklima in Wohnen und Gewerbe – Haustechnik Rhein-Ahr in Remagen.",
  },
  {
    slug: "wartung",
    title: "Wartung & Revision",
    shortDescription:
      "Herstellerunabhängige Wartung und schnelle Hilfe – auch bei Systemen anderer Anbieter.",
    intro:
      "Wir warten Ihre bestehenden Geräte herstellerunabhängig und sind auch bei Ausfällen schnell für Sie da – ob Gasheizung, Ölheizung, Wärmepumpe oder Klimagerät, ob eigenes oder fremdes System.",
    features: [
      "Gas- und Ölheizung",
      "Wärmepumpe und Klimageräte",
      "Herstellerunabhängig",
      "Schnelle Hilfe bei Ausfällen",
    ],
    suitableFor: ["Bestehende Anlagen", "Fremdsysteme", "Regelmäßige Wartung"],
    image: "/images/services/solar-placeholder.webp",
    seoTitle: "Wartung & Revision in Remagen",
    seoDescription:
      "Herstellerunabhängige Wartung von Heizung, Wärmepumpe und Klima – Haustechnik Rhein-Ahr in Remagen.",
  },
];

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));
