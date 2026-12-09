'use client'
import React from 'react';

const VideoShowcase: React.FC = () => {
  return (
    <section className="bg-white py-24 lg:py-48">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Üst Bilgi */}
        <div className="flex justify-between items-end mb-12 border-b border-black/5 pb-8">
          <div>
            <span className="text-[10px] font-black tracking-[0.5em] uppercase text-blue-600 mb-2 block">
              Motion Archive
            </span>
            <h2 className="text-3xl lg:text-5xl font-medium tracking-tighter text-black">
              Dijital <span className="italic text-black/40">Stüdyo&apos;26</span>
            </h2>
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-black/30 leading-relaxed">
              Adana Based Studio <br /> Aesthetic Excellence
            </p>
          </div>
        </div>

        {/* Video Alanı */}
        <div className="relative group overflow-hidden rounded-sm shadow-[0_30px_100px_-20px_rgba(0,0,0,0.1)]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full aspect-video lg:aspect-[21/9] object-cover grayscale hover:grayscale-0 transition-all duration-[2000ms] ease-in-out"
          >
            {/* Seçtiğim Estetik Mimari Video */}
            <source 
              src="/video.mp4" 
              type="video/mp4" 
            />
          </video>

          {/* Minimal Video Overlay */}
          <div className="absolute inset-0 bg-black/5 pointer-events-none" />
          
          <div className="absolute bottom-8 left-8 flex items-center gap-4">
             <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-[2px] h-3 bg-white/40 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
             </div>
             <span className="text-[8px] text-white/60 font-black uppercase tracking-[0.4em]">Atmospheric Sequence</span>
          </div>
        </div>

        {/* Alt Metin */}
        <div className="grid grid-cols-1 lg:grid-cols-12 mt-16">
          <div className="lg:col-span-7">
            <p className="text-xl lg:text-3xl font-light text-black/80 leading-tight tracking-tight">
              Bizim için yazılım, sadece kodlardan ibaret değil; <br />
              <span className="font-medium italic">dijital bir strüktür inşasıdır.</span>
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end items-end">
             <p className="text-[11px] text-black/40 uppercase tracking-widest font-bold text-right border-l border-black/10 pl-6">
                Visualizing <br /> Future Systems
             </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VideoShowcase;