'use client'
import React, { useRef } from 'react';
import { gsap } from 'gsap';

const services = [
  {
    title: "Web Uygulamaları",
    tags: ["UI/UX", "Next.js", "React", "Performance", "SEO"],
    description: "Markanızı dijitalde güçlü temsil eden, hızlı, modern ve ölçeklenebilir web uygulamaları geliştiriyoruz."
  },
  {
    title: "Mobil Uygulamalar",
    tags: ["React Native", "iOS", "Android", "Cross-Platform"],
    description: "Kullanıcıların severek kullandığı, stabil ve performanslı mobil uygulamaları uçtan uca hayata geçiriyoruz."
  },
  {
    title: "Masaüstü Yazılımlar",
    tags: ["Windows", "DevExpress", ".NET", "Enterprise"],
    description: "İş süreçlerinizi hızlandıran, güvenilir ve güçlü masaüstü yazılım çözümleri üretiyoruz."
  },
  {
    title: "E-Ticaret Çözümleri",
    tags: ["Shop", "Payment", "CRM", "ERP Integration", "Performance"],
    description: "Satış odaklı, güvenli ödeme altyapısına sahip ve entegre çalışan e-ticaret sistemleri geliştiriyoruz."
  },
  {
    title: "SaaS Projeleri",
    tags: ["Cloud", "Scalable", "Multi-Tenant", "API"],
    description: "Fikirden ürüne, ölçeklenebilir ve sürdürülebilir SaaS platformlarını tüm altyapısıyla birlikte inşa ediyoruz."
  }
];


const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    const target = document.getElementById(`title-${index}`);
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;

    gsap.to(target, {
      x: x,
      y: y,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index: number) => {
    const target = document.getElementById(`title-${index}`);
    if (target) {
      gsap.to(target, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.3)",
      });
    }
  };

  return (
    <section 
      id="services"
      ref={containerRef} 
      className="bg-[#ffffff] py-24 lg:py-18 px-6 lg:px-16 text-[#050505] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        
        {/* Üst Başlık */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-32 border-b border-black/10 pb-10">
          <div className="flex flex-col">
            <span className="text-blue-600 font-mono text-[10px] tracking-[0.6em] uppercase mb-4">/ Hizmetler</span>
            <h2 className="text-[12vw] lg:text-[7vw] font-black uppercase leading-none tracking-tighter">
              Neler <span className="text-transparent stroke-black">Yapıyoruz ?</span>
            </h2>
          </div>
          <p className="hidden lg:block text-[10px] font-bold tracking-[0.4em] text-black/30 uppercase italic">
            Visualizing the future of web.
          </p>
        </div>

        {/* Hizmet Satırları */}
        <div className="flex flex-col group/list">
          {services.map((service, index) => (
            <div 
              key={index}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
              className="group relative flex flex-col lg:flex-row items-start lg:items-center py-16 border-b border-black/10 transition-all duration-700 hover:opacity-100 group-hover/list:opacity-30"
            >
              {/* Sol: Numara ve Başlık */}
              <div className="flex items-center gap-10 lg:w-3/5 z-10">
                <span className="text-blue-600 font-mono text-xl font-bold opacity-30 group-hover:opacity-100 transition-opacity">
                  0{index + 1}
                </span>
                <h3 
                  id={`title-${index}`}
                  className="text-5xl lg:text-7xl font-black tracking-tighter transition-all duration-500 group-hover:text-blue-600 group-hover:pl-4 pointer-events-none"
                >
                  {service.title}
                </h3>
              </div>

              {/* Sağ: Açıklama ve Etiketler */}
              <div className="mt-8 lg:mt-0 lg:w-2/5 flex flex-col lg:items-end">
                <p className="text-black/60 text-sm lg:text-base max-w-sm lg:text-right mb-8 leading-relaxed transition-all duration-500 group-hover:text-black">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  {service.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-[9px] font-black tracking-widest uppercase border border-black/10 px-4 py-1.5 rounded-full group-hover:border-blue-600 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Alt Çizgi Animasyonu */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-700 ease-in-out group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* CTA Alanı */}
        <div className="mt-40 flex flex-col items-center">
          <div className="w-[1px] h-24 bg-gradient-to-b from-blue-600 to-transparent mb-10" />
          <button className="text-[11px] font-black tracking-[0.8em] text-black/20 uppercase hover:text-blue-600 hover:tracking-[1em] transition-all duration-500">
              Bir Proje Başlat
          </button>
        </div>

      </div>

      <style jsx>{`
        .stroke-black { 
          -webkit-text-stroke: 1.5px rgba(0,0,0,0.8); 
          color: transparent;
        }
        @media (max-width: 1024px) {
          .stroke-black { -webkit-text-stroke: 1px rgba(0,0,0,0.8); }
        }
      `}</style>
    </section>
  );
};

export default Services;