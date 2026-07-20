import type { Metadata } from "next";
import type { Service } from "@/content/services";

export function serviceMetadata(service: Service): Metadata {
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/leistungen/${service.slug}` },
  };
}
