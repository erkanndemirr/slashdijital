import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import { Reveal } from "@/components/Reveal"; // Reveal bileşenini import ediyoruz
import VideoShowcase from "@/components/VideoShowcase";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: siteConfig.logo, alt: `${siteConfig.name} logosu` }],
  },
};

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      
      {/* HeroSection kendi giriş animasyonuna sahip olduğu için 
        onu Reveal ile sarmıyoruz. 
      */}
      <HeroSection />

      {/* Aşağıdaki bölümler scroll yaptıkça sırayla belirecek */}
      
      <Reveal width="100%">
        <Services />
      </Reveal>

      <Reveal width="100%">
        <About />
      </Reveal>
  

      <Reveal width="100%">
        <Portfolio />
      </Reveal>

      <Reveal width="100%">
        <Contact />
      </Reveal>

    </main>
  );
}