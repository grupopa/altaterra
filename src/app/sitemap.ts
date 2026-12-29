import type { MetadataRoute } from "next";
import { services } from "@/lib/services";

const site = "https://altaterraengenharia.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site },
    ...services.map(({ slug }) => ({ url: `${site}/servicos/${slug}` }))
  ];
}
