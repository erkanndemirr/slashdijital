'use client'
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const [count, setCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline();

    const handleMove = (e: MouseEvent | TouchEvent) => {
      const point = 'touches' in e ? e.touches[0] : e;
      const x = point.clientX;
      const y = point.clientY;

      gsap.to(cursorRef.current, {
        x: x, y: y,
        duration: 0.1, ease: "none"
      });
      
      gsap.to(videoRef.current, {
        x: (x - window.innerWidth / 2) * 0.04,
        y: (y - window.innerHeight / 2) * 0.04,
        duration: 1.5,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);

    tl.to({}, {
      duration: 2.5,
      onUpdate: function() { setCount(Math.round(this.progress() * 100)); },
      ease: "expo.inOut"
    });

    tl.to(counterRef.current, { 
      scale: 5, 
      opacity: 0, 
      duration: 1, 
      ease: "expo.in",
      display: "none" 
    })
    .call(() => setIsLoaded(true))
    .fromTo(wordRefs.current, 
      { y: 100, rotateX: -45, opacity: 0 },
      { y: 0, rotateX: 0, opacity: 1, duration: 1.2, stagger: 0.08, ease: "expo.out" },
      "-=0.5"
    );

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-[#ffffff] text-[#050505] overflow-hidden font-sans">
      
      {/* 1. ARKA PLAN GÖRSELİ - Açık tema için daha parlak ve düşük opacity */}
      <div 
        ref={videoRef} 
        className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.05] lg:opacity-[0.1] scale-125"
      >
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070" 
          alt=""
          aria-hidden="true"
          className="w-full h-full lg:w-[80%] lg:h-[80%] object-cover grayscale transition-opacity duration-1000"
          style={{ opacity: isLoaded ? 1 : 0 }}
        />
        {/* Grain (Kumlanma) Katmanı - Açık zeminde daha belirgin olması için ayarlandı */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none mix-blend-multiply" />
      </div>

      {/* 2. GLOW EFFECT - Mavi ama çok daha hafif ve beyazla uyumlu */}
      <div 
        ref={cursorRef} 
        className="fixed w-[60vw] h-[60vw] lg:w-[35vw] lg:h-[35vw] rounded-full z-10 pointer-events-none blur-[80px] lg:blur-[130px] bg-blue-400/10 lg:bg-blue-200/30" 
        style={{ left: 0, top: 0, transform: 'translate(-50%, -50%)' }} 
      />

 {/* 3. PRELOADER - Modern & Minimalist Edition */}
      <div 
        ref={counterRef} 
        aria-hidden="true"
        data-nosnippet
        className="fixed inset-0 z-[2000] bg-white flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Arka Planda Hareket Eden İnce İlerleme Çizgisi */}
        <div 
          className="absolute bottom-0 left-0 h-[2px] bg-blue-600 transition-all duration-300 ease-out"
          style={{ width: `${count}%` }}
        />

        {/* Teknik Bilgi Detayı */}
        <div className="absolute top-10 flex flex-col items-center gap-2">
          <span data-text="System Initialization" className="text-[10px] font-black tracking-[0.6em] uppercase text-black/20 before:content-[attr(data-text)]" />
          <div className="w-1 h-1 bg-blue-600 rounded-full animate-ping" />
        </div>

        {/* Ana Sayıcı Alanı */}
        <div className="relative flex items-center justify-center">
          {/* Arka Planda Büyük Sönük Sayı (Estetik Amaçlı) */}
          <span data-text={String(count)} className="absolute text-[40vw] font-black text-black/[0.02] select-none pointer-events-none translate-y-10 before:content-[attr(data-text)]" />
          
          <div className="relative flex items-baseline overflow-hidden h-[25vw] lg:h-[20vw]">
             <span data-text={String(count)} className="text-[25vw] lg:text-[20vw] font-black tracking-tighter text-black tabular-nums leading-none before:content-[attr(data-text)]" />
             <span data-text="%" className="text-[5vw] lg:text-[3vw] font-light text-blue-600 ml-2 mb-[4vw] before:content-[attr(data-text)]" />
          </div>
        </div>

        {/* Alt Bilgi */}
        <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center text-black/30 font-mono text-[9px] uppercase tracking-[0.3em]">
          <span data-text="© 2026 Slash Dijital" className="before:content-[attr(data-text)]" />
          <div className="flex gap-4">
            <span data-text="Loading Assets" className="before:content-[attr(data-text)]" />
            <span data-text={`${count}%`} className="inline-block w-8 text-right text-black/60 font-bold before:content-[attr(data-text)]" />
          </div>
        </div>
      </div>

      {/* 4. GRID SYSTEM - Açık gri çizgiler */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="grid grid-cols-6 lg:grid-cols-12 h-full w-full">
          {[...Array(12)].map((_, i) => (
            <div key={i} className={`border-r border-black/[0.05] h-full ${i >= 6 ? 'hidden lg:block' : ''}`} />
          ))}
        </div>
      </div>

      {/* 6. ANA BAŞLIK - Keskin siyah metinler */}
      <div className="relative z-20 w-full h-full flex flex-col justify-center px-6 lg:px-30 pt-10">
        {/* SEO: Ana başlık ekranda görünmez; görsel slogan aşağıdaki div'de aynen korunur */}
        <h1 className="sr-only">Slash Dijital – Adana Yazılım Firması: Web, Mobil ve Özel Yazılım</h1>
        <div className="flex flex-col text-[13vw] lg:text-[10vw] font-black  tracking-tighter leading-[0.9] lg:leading-[0.8]">
          
          <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-10">
            <span ref={el => { wordRefs.current[0] = el; }} className="inline-block text-[#050505]">Dijitalde</span>
            <div className="hidden lg:block h-[2px] flex-grow bg-black/10" />
            <span ref={el => { wordRefs.current[1] = el; }} className="inline-block stroke-text opacity-30">ÖNE</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between mt-2 lg:mt-4 gap-4">
            <span ref={el => { wordRefs.current[3] = el; }} className="inline-block text-[3vw] lg:text-[1.5vw] font-medium tracking-[0.4em] lg:tracking-[0.8em] text-black/40 uppercase">
               Yarın için bugün
            </span>
            <span ref={el => { wordRefs.current[4] = el; }} className="inline-block self-end lg:self-auto text-[#050505]">
               Çık
            </span>
          </div>
        </div>

        {/* 7. ALT BİLGİLER */}
        <div className="absolute bottom-10 left-6 right-6 lg:left-10 lg:right-10 flex flex-row justify-between items-end">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-20">
                <div className="flex flex-col gap-1 lg:gap-2">
                    <span className="text-[7px] lg:text-[8px] tracking-widest text-black/30 uppercase font-bold">Konum</span>
                    <span className="text-[10px] lg:text-xs font-mono text-black/60">Adana Yazılım Firması</span>
                </div>
            </div>

            <div className="flex flex-col items-center gap-3">
                <div className="w-[1px] h-12 lg:h-20 bg-gradient-to-b from-blue-600 to-transparent relative overflow-hidden">
                    <div className="absolute top-0 w-full h-1/2 bg-blue-600 animate-scroll-line" />
                </div>
                <span className="text-[7px] lg:text-[8px] tracking-[0.4em] font-bold text-black/40 uppercase">Scroll</span>
            </div>
        </div>
        {/* Hero'dan Services'e Geçiş Maskesi */}
<div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-30" />

      </div>

      <style jsx>{`
        .stroke-text { -webkit-text-stroke: 1px #050505; color: transparent; }
        @media (min-width: 1024px) { .stroke-text { -webkit-text-stroke: 1.5px #050505; } }
        
        @keyframes scroll-line {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
        }
        .animate-scroll-line {
            animation: scroll-line 2.5s cubic-bezier(0.75, 0, 0.25, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;