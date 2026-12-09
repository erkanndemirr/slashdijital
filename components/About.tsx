'use client'
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

 useEffect(() => {
    if (!textRef.current) return;

    // Kelimeleri tek tek sarıyoruz
    const words = textRef.current.innerText.split(" ");
    textRef.current.innerHTML = words
      .map(word => `<span class="inline-block opacity-[0.15] transition-all duration-500" style="color: #a3a3a3;">${word}</span>`)
      .join(" ");

    const spans = textRef.current.querySelectorAll('span');

    // Scroll ile kelimelerin renk ve opacity değişimi
    gsap.to(spans, {
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 95%", // Biraz daha erken başlasın
        end: "bottom 75%",
        scrub: 0.5,
      },
      opacity: 1,
      color: "#050505", // BURASI: Beyaz yerine tam siyah yapıldı
      stagger: 0.1,
    });

    // Arka plandaki objelerin hareketi
    gsap.to(".bg-element", {
      scrollTrigger: {
        trigger: sectionRef.current,
        scrub: true
      },
      y: -80,
      rotate: 5,
      ease: "none"
    });
  }, []);

  return (
    <section 
      id="about"
      ref={sectionRef} 
      className="relative bg-[#ffffff] py-32 lg:py-20 px-6 lg:px-20 overflow-hidden border-t border-black/[0.03]"
    >
      
      {/* 1. Dekoratif Arka Plan Elementleri (Soft Mavi Dokunuşlar) */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="bg-element absolute top-20 right-20 w-80 h-80 bg-blue-50 rounded-full blur-[100px]" />
        <div className="bg-element absolute bottom-40 left-10 w-96 h-[1px] bg-gradient-to-r from-blue-200 to-transparent rotate-12" />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        
        {/* 2. Bölüm Etiketi */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-8 h-[1px] bg-blue-600" />
          <span className="text-blue-600 font-mono text-[10px] tracking-[0.5em] uppercase font-bold">
            / Biz Kimiz ?
          </span>
        </div>

        {/* 3. Ana Manifesto Metni */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <p 
              ref={textRef} 
              className="text-3xl lg:text-5xl font-medium leading-[1.25] tracking-tighter text-black"
            >
            Biz, sadece kod yazan bir ekip değiliz. Biz, fikirleri ürüne, hayalleri çalışan sistemlere dönüştüren bir yazılım ofisiyiz.
Kullanıcının hissettiğini, markanın anlatmak istediğini ve teknolojinin sınırlarını aynı potada eritiriz.
Kısacası
Biz, işinizi dijitale taşıyan değil
dijitali işinizin kalbine yerleştiren bir yazılım şirketiyiz.
            </p>
          </div>

          {/* 4. Yan Detaylar */}
          <div className="lg:col-span-4 flex flex-col justify-end gap-12 lg:pl-20">
            <div className="space-y-2">
              <h4 className="text-blue-600 font-mono text-[9px] tracking-[0.4em] uppercase font-bold">Est. 2024</h4>
              <p className="text-black/40 text-xs leading-relaxed uppercase tracking-widest font-medium">
                Adana merkezli, küresel odaklı bir vizyon.
              </p>
            </div>
            
            <div className="space-y-2 border-l border-black/10 pl-6">
              <h4 className="text-black font-black text-xl uppercase italic tracking-tighter">
                Innovation <br /> First.
              </h4>
              <p className="text-black/30 text-[10px] uppercase tracking-widest font-bold">
                Sınırları zorlayan projeler.
              </p>
            </div>
          </div>
        </div>

        {/* 5. Alt Detay (Teknik Veri Görünümü - Light Version) */}
        <div className="mt-32 flex justify-between items-center border-t border-black/[0.05] pt-10 opacity-40">
          <div className="text-[9px] font-mono tracking-widest text-black uppercase font-medium">
            Lat: 37.0000° N | Lon: 35.3213° E
          </div>
          <div className="hidden lg:block w-32 h-[1px] bg-black/10" />
          <div className="text-[9px] font-mono tracking-widest text-black uppercase italic font-medium">
            Focus: Digital Soul & Structural Integrity
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;