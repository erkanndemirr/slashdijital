import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// İndekslenmesi istenen sayfalar. Şehir ve hizmet sayfaları eklendikçe bu listeye eklenmeli.
// /portfolio şu an noindex olduğu için bilinçli olarak listede yok.
const routes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [{ path: "/", changeFrequency: "monthly", priority: 1 }];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
