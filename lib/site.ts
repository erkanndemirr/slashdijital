// Firma bilgileri: metadata, JSON-LD ve sitemap bu tek kaynaktan beslenir.
export const siteConfig = {
  name: "Slash Dijital",
  url: "https://slashdijital.com",
  title: "Slash Dijital | Adana Yazılım Firması – Web, Mobil ve Özel Yazılım",
  description:
    "Adana merkezli yazılım firması Slash Dijital; Adana, Gaziantep ve Niğde'de web sitesi, mobil uygulama, masaüstü yazılım, e-ticaret ve SaaS çözümleri geliştirir.",
  locale: "tr_TR",
  email: "slashdijital@gmail.com",
  phone: "+905075792765",
  phoneDisplay: "+90 507 579 27 65",
  address: {
    locality: "Adana",
    region: "Adana",
    country: "TR",
  },
  geo: { latitude: 37.0, longitude: 35.3213 },
  areaServed: ["Adana", "Gaziantep", "Niğde"],
  services: [
    "Web Uygulamaları",
    "Mobil Uygulamalar",
    "Masaüstü Yazılımlar",
    "E-Ticaret Çözümleri",
    "SaaS Projeleri",
  ],
  logo: "/slash.png",
  sameAs: [] as string[],
} as const;
