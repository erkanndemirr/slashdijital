'use client'
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Magnetic from './Magnetic';
import Image from 'next/image';

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Arka plandaki büyük yazının süzülme animasyonu
    gsap.to(".bg-text-float", {
      y: -40,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, []);

  return (
    <section ref={containerRef} className="relative bg-[#ffffff] py-32 lg:py-48 px-6 lg:px-20 overflow-hidden border-t border-black/[0.03]">
      
      {/* 1. ARKA PLAN AYDINLATMASI (Yumuşak Işıklar) */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-50/50 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-blue-50/30 blur-[120px] pointer-events-none" />

      {/* 2. ARKA PLAN YAZISI (Açık Gri / Ghost Text) */}
      <div className="bg-text-float absolute top-1/2 left-0 w-full text-center pointer-events-none opacity-[0.03] select-none z-0">
        <span className="text-[20vw] font-black uppercase tracking-tighter text-black">
          SAY HELLO
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Üst Başlık */}
        <div className="flex flex-col mb-24 lg:mb-40">
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[1px] bg-blue-600" />
            <span className="text-blue-600 font-mono text-[10px] lg:text-xs tracking-[0.6em] uppercase font-bold">
              / Bizimle İletişime Geçin
            </span>
          </div>
          
          <h2 className="text-[14vw] lg:text-[9vw] font-black uppercase tracking-tighter leading-[0.8] text-[#050505]">
            İlk Adımı <br />
            <span className="text-blue-600 italic font-light tracking-tight hover:text-black transition-all duration-700 cursor-pointer">
             Atalım
            </span>
          </h2>
        </div>

        {/* İletişim Kartları (Temiz Beyaz Cam Kartlar) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-1">
          
          {/* E-posta Kartı */}
          <div className="col-span-1 lg:col-span-2 bg-black/[0.02] border border-black/[0.05] p-10 lg:p-16 rounded-3xl backdrop-blur-md group hover:bg-black/[0.04] transition-all duration-500">
          
             <span className="text-black/30 text-[10px] font-bold tracking-[0.4em] uppercase block mb-8">İletişim</span>
           <Magnetic>
 <a 
                href="mailto:hello@yazilim.ofisi" 
                className="text-3xl lg:text-6xl font-medium tracking-tighter text-[#050505] group-hover:text-blue-600 transition-colors block break-words"
             >
                hello@yazilimofisi.tech
             </a>
           </Magnetic>
            
             <div className="h-[1px] w-0 bg-blue-600 mt-10 group-hover:w-full transition-all duration-1000" />
          </div>

          {/* Bilgi Kartı */}
          <div className="bg-black/[0.02] border border-black/[0.05] p-10 lg:p-16 rounded-3xl backdrop-blur-md flex flex-col justify-between">
             <div className="space-y-8">
                <div>
                   <span className="text-black/30 text-[10px] font-bold tracking-[0.4em] uppercase block mb-4">Socials</span>
                   <div className="flex flex-wrap gap-4">
                      {['IG', 'BE', 'LI', 'TW'].map((s) => (
                        <a key={s} href="#" className="text-black/60 hover:text-blue-600 font-bold transition-colors text-xs">{s}</a>
                      ))}
                   </div>
                </div>
                <div>
                   <span className="text-black/30 text-[10px] font-bold tracking-[0.4em] uppercase block mb-4">Location</span>
                   <p className="text-black/70 text-sm tracking-widest leading-loose uppercase font-medium">
                      Gaziantep, TR <br /> Future
                   </p>
                </div>
             </div>
             <div className="mt-12 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-black/40 font-bold tracking-widest uppercase">Akitf</span>
             </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-32 pt-10 border-t border-black/[0.05] flex flex-col lg:flex-row justify-between items-center gap-6">
           <div className="text-2xl font-black tracking-tighter text-[#050505]">
                    <Image src='/slash.png' alt='logo' width={200} height={200}/>
           </div>
           <div className="text-[9px] font-bold tracking-[0.4em] text-black/20 uppercase">
             © 2026 Crafted by yazilimofisi.tech
           </div>
           <button 
             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
             className="text-[9px] font-black tracking-[0.4em] text-black/40 hover:text-blue-600 transition-colors uppercase border-b border-black/[0.05] pb-1"
           >
              Üste Çık ↑
           </button>
        </div>

      </div>
    </section>
  );
};

export default Contact;