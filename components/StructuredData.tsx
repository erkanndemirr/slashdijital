import { siteConfig } from "@/lib/site";

// Arama motorları için yapılandırılmış veri (JSON-LD). Görsel çıktısı yoktur.
export default function StructuredData() {
  const businessId = `${siteConfig.url}/#business`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        image: `${siteConfig.url}${siteConfig.logo}`,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          addressCountry: siteConfig.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        },
        areaServed: siteConfig.areaServed.map((city) => ({
          "@type": "City",
          name: city,
        })),
        knowsAbout: siteConfig.services,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Yazılım Hizmetleri",
          itemListElement: siteConfig.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service,
              provider: { "@id": businessId },
              areaServed: siteConfig.areaServed.map((city) => ({
                "@type": "City",
                name: city,
              })),
            },
          })),
        },
        ...(siteConfig.sameAs.length > 0 && { sameAs: siteConfig.sameAs }),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: "tr-TR",
        publisher: { "@id": businessId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
