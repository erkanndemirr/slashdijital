'use client'
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  const menuLinks = [
    { name: "Anasayfa", path: "/" },
    { name: "Hizmetler", path: "#services" },
    { name: "Hakkımızda", path: "#about" },
     { name: "Projeler", path: "#projects" },
       { name: "İletişim", path: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ paused: true })
        .to(menuRef.current, { display: "flex", duration: 0 })
        .to(bgRef.current, { height: "100%", duration: 0.8, ease: "expo.inOut" })
        .from(".nav-link-item", { y: 80, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power4.out" }, "-=0.4");
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isOpen) {
      tl.current?.play();
      document.body.style.overflow = "hidden";
    } else {
      tl.current?.reverse();
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const handleMagnetic = (e: React.MouseEvent<HTMLElement>, power = 0.3) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * power, y: y * power, duration: 0.4, ease: "power2.out" });
  };

  const resetMagnetic = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 flex justify-center ${isScrolled ? 'py-4' : 'py-8'}`}>
        <div 
          className={`
            w-full max-w-[1800px] px-6 lg:px-12 flex items-center justify-between transition-all duration-500
            ${isScrolled ? 'bg-white/80 backdrop-blur-2xl py-3 px-8 rounded-full border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.05)] mx-6' : 'bg-transparent'}
          `}
        >
          
          {/* LOGO */}
          <div 
            onMouseMove={(e) => handleMagnetic(e, 0.2)} onMouseLeave={resetMagnetic}
            className="flex-1"
          >
            <div className={`font-black tracking-tighter cursor-pointer text-xl lg:text-2xl transition-colors duration-500 ${isScrolled ? 'text-black' : 'text-black'}`}>
       <Image src='/slash.png' alt='Slash Dijital logosu' width={200} height={200}/>
            </div>
          </div>

          {/* ORTA KAPSÜL */}
          <div 
            onMouseMove={(e) => handleMagnetic(e, 0.15)} 
            onMouseLeave={resetMagnetic}
            className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300
              ${isScrolled ? 'bg-black/[0.03] border-black/5' : 'bg-black/[0.03] border-black/5 hover:border-black/10'}
            `}
          >
            {menuLinks.map((link) => (
              <a 
                key={link.name}
                href={link.path}
                className="px-6 py-2 text-[9px] font-black tracking-[0.2em] uppercase text-black/40 hover:text-black transition-colors rounded-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* SAĞ TARAF */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            
            {/* İLETİŞİME GEÇ */}
            <a 
              href="#contact" 
              onMouseMove={(e) => handleMagnetic(e, 0.3)}
              onMouseLeave={resetMagnetic}
              className={`
                relative flex items-center justify-center font-black tracking-widest uppercase transition-all duration-500 rounded-full group overflow-hidden max-sm:hidden
                ${isScrolled ? 'bg-blue-600 text-white text-[9px] px-6 py-3' : 'bg-black text-white text-[10px] px-5 py-3.5 shadow-xl'}
              `}
            >
              <span className="relative z-10">İLETİŞİME GEÇ</span>
              <div className="absolute inset-0 top-full bg-blue-600 transition-all duration-500 ease-in-out group-hover:top-0" />
            </a>

            {/* MENÜ BUTONU */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              onMouseMove={(e) => handleMagnetic(e, 0.4)}
              onMouseLeave={resetMagnetic}
              className="flex items-center gap-3 bg-black/[0.03] border border-black/5 px-6 py-3.5 rounded-full hover:border-blue-600 transition-all duration-300"
            >
              <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${isOpen ? 'text-blue-500' : 'text-black'}`}>
                {isOpen ? 'CLOSE' : 'MENU'}
              </span>
              <div className="flex flex-col gap-1 w-4">
                <div className={`h-[1.5px] bg-black transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-[1.8px] bg-blue-500' : 'w-4'}`} />
                <div className={`h-[1.5px] bg-black transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-[1.8px] bg-blue-500' : 'w-2 self-end'}`} />
              </div>
            </button>
          </div>

        </div>
      </nav>

      {/* --- AÇILIR MENÜ PANELİ (LIGHT MODE) --- */}
      <div ref={menuRef} className="fixed inset-0 z-[999] hidden flex-col">
        <div ref={bgRef} className="absolute top-0 left-0 w-full h-0 bg-[#f8f8f8] overflow-hidden">
          <div className="h-full w-full max-w-[1800px] mx-auto px-6 lg:px-20 flex flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="flex flex-col gap-6 lg:gap-5">
                {menuLinks.map((link, i) => (
                  <a key={i} href={link.path} onClick={() => setIsOpen(false)} className="nav-link-item group flex items-center gap-6">
                    <span className="text-blue-600 font-mono text-xl lg:text-2xl font-bold italic">0{i+1}</span>
                    <span className="text-5xl lg:text-8xl font-black text-black uppercase tracking-tighter group-hover:text-blue-600 group-hover:pl-6 transition-all duration-500">{link.name}</span>
                  </a>
                ))}
              </div>
              
              <div className="nav-info-box hidden lg:flex flex-col gap-12 bg-black/[0.02] p-12 border border-black/5 rounded-3xl">
                <div className="space-y-4">
                  <p className="text-blue-600 font-mono text-xs tracking-[0.5em] uppercase font-black italic">Contact Us</p>
                  <a href="mailto:slashdijital@gmail.com" className="block text-3xl text-black font-light tracking-tight hover:text-blue-600 transition-colors cursor-pointer">slashdijital@gmail.com</a>
                </div>
                <div className="h-[1px] w-full bg-black/5" />
                <div className="flex gap-10">
                    <div className="space-y-2">
                        <p className="text-black/20 text-[10px] font-black uppercase tracking-widest">Office</p>
                        <p className="text-black text-xs tracking-widest">ADANA / TR</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-black/20 text-[10px] font-black uppercase tracking-widest">Telefon</p>
                        <a href="tel:+905075792765" className="block text-black text-xs tracking-widest">+90 507 579 27 65</a>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;