'use client'
import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const projects = [
  {
    title: "Web uygulamaları",
    type: "Architecture / Web",
    year: "2024",
    image: "/2.png",
    alt: "Slash Dijital tarafından geliştirilen şömine firması kurumsal web sitesinin dizüstü bilgisayarda görünümü",
  },
  {
    title: "Mobil Uygulamalar",
    type: "Branding / Identity",
    year: "2026",
    image: "/4.png",
    alt: "Slash Dijital tarafından geliştirilen seyahat forumu mobil uygulamasının ekran görüntüleri",
  },
  {
    title: "Masaüstü Yazılımlar",
    type: "Development",
    year: "2025",
    image: "/3.png",
    alt: "Slash Dijital tarafından geliştirilen stok ve satış raporlama masaüstü yazılımının ekran görüntüsü",
  }

];

const Portfolio: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Sadece masaüstünde (ekran genişliği > 1024px) çalıştır
      if (window.innerWidth > 1024 && imageContainerRef.current) {
        gsap.to(imageContainerRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="projects" className="relative bg-white py-24 lg:py-60 overflow-hidden border-t border-black/[0.03]">
      
      {/* MASAÜSTÜ FLOATING IMAGE (Sadece lg ekranlarda görünür) */}
      <div 
        ref={imageContainerRef}
        className="hidden lg:block fixed top-0 left-0 w-[400px] h-[550px] pointer-events-none z-50 overflow-hidden rounded-xl opacity-0 transition-all duration-500 ease-out"
        style={{ 
          opacity: activeImage ? 1 : 0, 
          transform: `translate(-50%, -50%) scale(${activeImage ? 1 : 0.8})`,
          visibility: activeImage ? 'visible' : 'hidden'
        }}
      >
        {projects.map((proj) => (
          <img
            key={proj.title}
            src={proj.image}
            className={`absolute inset-0 w-full h-full object-cover grayscale transition-opacity duration-500 ${activeImage === proj.image ? 'opacity-100' : 'opacity-0'}`}
            alt={proj.alt}
          />
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
        {/* Üst Başlık */}
        <div className="flex flex-col lg:flex-row items-baseline justify-between mb-16 lg:mb-32 border-b border-black/10 pb-10">
          <h2 className="text-[14vw] lg:text-[8vw] font-black uppercase tracking-tighter leading-none text-black">
            Projeler
          </h2>
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-black/30 mt-4 lg:mt-0">
            Selected Works / 03
          </span>
        </div>

        {/* Proje Listesi */}
        <div className="flex flex-col">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveImage(project.image)}
              onMouseLeave={() => setActiveImage(null)}
              className="group relative flex flex-col py-10 lg:py-16 border-b border-black/[0.05] cursor-pointer transition-all duration-500"
            >
              {/* MOBİL GÖRSEL (Sadece mobilde görünür) */}
              <div className="lg:hidden w-full aspect-video overflow-hidden rounded-lg mb-6">
                <img src={project.image} alt={project.alt} className="w-full h-full object-cover grayscale" />
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between z-10 lg:group-hover:px-8 transition-all duration-500">
                <div className="flex items-center gap-6 lg:gap-20">
                  <span className="text-xs lg:text-sm font-mono text-black/20 italic group-hover:text-blue-600 transition-colors">
                    0{index + 1}
                  </span>
                  <div className="flex flex-col">
                    <h3 className="text-3xl lg:text-7xl font-bold  tracking-tighter text-black group-hover:text-blue-600 transition-all duration-500">
                      {project.title}
                    </h3>
                    <span className="text-[9px] lg:text-[10px] font-black tracking-[0.3em] uppercase text-black/30 mt-2">
                      {project.type}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-10 mt-6 lg:mt-0">
                  <span className="font-mono text-xs lg:text-sm text-black/20 group-hover:text-black transition-colors">
                    [{project.year}]
                  </span>
                  <div className="w-10 h-10 lg:w-16 lg:h-16 border border-black/10 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-500">
                    <span className="text-lg lg:text-2xl text-black group-hover:text-white transition-colors">↗</span>
                  </div>
                </div>
              </div>

              {/* Masaüstü Hover Efekti (Arka Plan Şeridi) */}
              <div className="hidden lg:block absolute inset-0 bg-black/[0.01] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
            </div>
          ))}
        </div>

        {/* Alt Buton */}
        <div className="mt-20 lg:mt-32 flex flex-col lg:flex-row justify-between items-center gap-10">
           <p className="max-w-md text-xs lg:text-sm text-black/40 font-medium leading-relaxed text-center lg:text-left">
             Her proje, sınırları zorlama ve dijital estetiği yeniden tanımlama arzusunun bir ürünüdür.
           </p>
           <button className="w-full lg:w-auto group relative px-12 lg:px-16 py-5 lg:py-6 bg-black text-white rounded-full overflow-hidden transition-all duration-500">
              <span className="relative z-10 text-[10px] lg:text-xs font-black tracking-[0.3em] uppercase">Tüm Arşivi İncele</span>
              <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
           </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;