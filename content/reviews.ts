export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// Kundenstimmen von der bestehenden Website des Betriebs übernommen.
// Vor Veröffentlichung mit dem Kunden abstimmen bzw. durch Google-Rezensionen ersetzen.
export const reviews: Review[] = [
  {
    author: "Umut Nalca",
    rating: 5,
    text: "Einfach Meisterleistung! Sehr saubere Arbeit! Qualität & Preis-Leistung TOP!",
  },
  {
    author: "Conny Kunhart",
    rating: 5,
    text: "Schnell und gut. Wir haben die Heizung in einem bestehenden Haus wechseln lassen und sie waren viel schneller fertig als erwartet. Freundlich und beantworten jede Frage. Jemand anderen werde ich nicht mehr kontaktieren – immer gerne wieder.",
  },
  {
    author: "Stefan L.",
    rating: 5,
    text: "Gestern ist die Heizung ausgefallen, an einem Brückentag. Die Jungs haben mir sehr schnell und freundlich geholfen – das konnte ich von den zwei Firmen, die ich vorher kontaktiert habe, nicht sagen. Respekt! Werde ich weiterempfehlen.",
  },
  {
    author: "Diana Klein",
    rating: 5,
    text: "Tolle Lösungen, zuverlässige Umsetzung und vor allem ein faires Miteinander. Auch die formelle Abwicklung und die Anträge wurden zweifelsohne in meinem Interesse erledigt. Vielen Dank!",
  },
];

export type Value = { title: string; text: string };

export const values: Value[] = [
  {
    title: "Nachhaltigkeit",
    text: "Zuverlässige Systeme, die nicht nur die Gegenwart bedienen, sondern die Weitsicht behalten.",
  },
  {
    title: "Schnelligkeit",
    text: "Ob Ausfall an einem von uns verbauten System oder einem Fremdsystem – wir nehmen uns jeder Lösung an.",
  },
  {
    title: "Teamflow",
    text: "Ein stark strukturiertes Team sorgt dafür, dass Ihre Haustechnik aus einer Hand ineinandergreift.",
  },
  {
    title: "Gemeinsam wachsen",
    text: "Wir verkaufen nicht einfach Haustechnik, sondern Lösungen als Symbiose zwischen Ihnen und uns.",
  },
];
