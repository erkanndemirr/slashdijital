import type { Metadata } from "next";

// Sayfa şu an örnek içerik barındırdığı için gerçek projeler eklenene kadar indekslenmez.
export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Slash Dijital'in web, mobil ve masaüstü yazılım alanında geliştirdiği seçilmiş projeler.",
  alternates: { canonical: "/portfolio" },
  robots: { index: false, follow: true },
};

export default function PortfolioLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
