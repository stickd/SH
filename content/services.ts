export type Service = {
  slug: "heizung" | "waermepumpen" | "bad-sanitaer" | "solartechnik" | "klimatechnik";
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
    title: "Heizungstechnik",
    shortDescription: "Planung, Modernisierung, Wartung und Reparatur für passende Heizlösungen.",
    intro: "Wir begleiten Heizungsprojekte von der Beratung bis zur fachgerechten Umsetzung.",
    features: [
      "Beratung und Planung",
      "Neuinstallation und Modernisierung",
      "Wartung und Reparatur",
      "Fußboden-, Etagen- und Zentralheizung",
    ],
    suitableFor: ["Neubau", "Modernisierung", "Bestehende Anlagen"],
    image: "/images/services/heating-placeholder.webp",
    seoTitle: "Heizungstechnik in Remagen",
    seoDescription:
      "Heizung planen, modernisieren und betreuen lassen – Krahe Sanitär & Heizung in Remagen.",
  },
  {
    slug: "waermepumpen",
    title: "Wärmepumpen",
    shortDescription: "Wärmepumpen sorgfältig planen und in passende Systeme integrieren.",
    intro:
      "Bei Wärmepumpen zählt das Zusammenspiel von Gebäude, Anlage und Bedarf. Wir beraten Sie zu einer passenden Lösung.",
    features: [
      "Persönliche Beratung",
      "Planung der Lösung",
      "Fachgerechte Installation",
      "Integration in bestehende Systeme",
    ],
    suitableFor: ["Neue Heizlösung", "Modernisierung", "Neubau"],
    image: "/images/services/heat-pump-placeholder.webp",
    seoTitle: "Wärmepumpen in Remagen",
    seoDescription:
      "Wärmepumpen sinnvoll planen und fachgerecht umsetzen lassen – Krahe in Remagen.",
  },
  {
    slug: "bad-sanitaer",
    title: "Bad & Sanitär",
    shortDescription:
      "Durchdachte Bäder, Sanierung und Sanitärarbeiten für große und kleine Räume.",
    intro:
      "Ein Bad soll zum Zuhause passen. Wir entwickeln funktionale Lösungen für Neubau und Sanierung.",
    features: ["Neue Bäder", "Badsanierung", "Lösungen für kleine Räume", "Sanitärarbeiten"],
    suitableFor: ["Neubau", "Badmodernisierung", "Kleine Badezimmer"],
    image: "/images/services/bathroom-placeholder.webp",
    seoTitle: "Bad & Sanitär in Remagen",
    seoDescription:
      "Bad planen, sanieren und modernisieren lassen – Krahe Sanitär & Heizung in Remagen.",
  },
  {
    slug: "solartechnik",
    title: "Solartechnik",
    shortDescription: "Beratung, professionelle Installation und Wartung von Solaranlagen.",
    intro:
      "Wir beraten Sie rund um Solarenergie und kümmern uns um die professionelle Umsetzung Ihrer Anlage.",
    features: ["Beratung", "Professionelle Installation", "Wartung"],
    suitableFor: ["Neubau", "Ergänzung bestehender Systeme", "Modernisierung"],
    image: "/images/services/solar-placeholder.webp",
    seoTitle: "Solartechnik in Remagen",
    seoDescription:
      "Solartechnik professionell planen, installieren und warten lassen – Krahe in Remagen.",
  },
  {
    slug: "klimatechnik",
    title: "Klimatechnik",
    shortDescription: "Für angenehmes Raumklima, gute Luft und passende Luftfeuchtigkeit.",
    intro:
      "Ein gutes Raumklima umfasst mehr als Temperatur. Wir beraten zu zeitgemäßen Lösungen für Ihr Gebäude.",
    features: ["Beratung", "Planung", "Installation", "Wartung und Reparatur"],
    suitableFor: ["Wohnräume", "Modernisierung", "Neue Projekte"],
    image: "/images/services/climate-placeholder.webp",
    seoTitle: "Klimatechnik in Remagen",
    seoDescription: "Klimatechnik und angenehmes Raumklima – Krahe Sanitär & Heizung in Remagen.",
  },
];

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));
