import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
export const metadata: Metadata = {
  title: "Kontakt",
  description: "Projektanfrage an Haustechnik Rhein-Ahr (Hesseler-Hammoudi GmbH) in Remagen senden.",
};
export default function ContactPage() {
  return <ContactSection />;
}
