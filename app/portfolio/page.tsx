'use client'
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link'; // Next.js Image componentini kullanıyoruz

const projects = [
  { 
    id: "01", 
    title: "VORTEX DESKTOP", 
    category: "Masaüstü Yazılım", 
    description: "Yapay zeka entegreli veri analiz ve görselleştirme yazılımı, yüksek performans ve kullanıcı deneyimi.", 
    img: "/project-vortex.jpg", // public klasörüne atılacak
    techStack: "Electron / C# / Python",
    ctaLink: "#"
  },
  { 
    id: "02", 
    title: "AURA WEB", 
    category: "Web Uygulama", 
    description: "Büyük ölçekli e-ticaret platformları için headless mimari ve yüksek performanslı ön yüz geliştirme.", 
    img: "/project-aura.jpg", // public klasörüne atılacak
    techStack: "Next.js / TypeScript / Node.js",
    ctaLink: "#"
  },
  { 
    id: "03", 
    title: "NEBULA APP", 
    category: "Mobil Uygulama", 
    description: "Finansal verileri güvenle yöneten, kullanıcı dostu ve hızlı mobil cüzdan uygulaması.", 
    img: "/project-nebula.jpg", // public klasörüne atılacak
    techStack: "React Native / GraphQL / AWS",
    ctaLink: "#"
  },
  { 
    id: "04", 
    title: "QUANTUM AI", 
    category: "Yapay Zeka", 
    description: "Karmaşık veri setleri üzerinde derin öğrenme algoritmaları ile öngörüsel modelleme.", 
    img: "/project-quantum.jpg", // public klasörüne atılacak
    techStack: "Python / TensorFlow / Cloud ML",
    ctaLink: "#"
  }
];

export default function ProjectsPage() {
  return (
    <main className="bg-[#1a1a1a] min-h-screen text-white">
      {/* Header Section */}
      <section className="pt-24 pb-16 px-6 lg:px-20 bg-[#121212] border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <span className="text-white/40 text-xs font-mono uppercase tracking-widest">
              [Bizim İşler]
            </span>
            <div className="flex gap-4">
              <button className="text-white/60 hover:text-white transition-colors text-xs font-mono">Destek</button>
              <button className="text-white/60 hover:text-white transition-colors text-xs font-mono">Araçlar</button>
              <button className="text-white/60 hover:text-white transition-colors text-xs font-mono">Mesajlar</button>
            </div>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Seçilmiş <br /> Dijital İşler.
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            Strateji, tasarım ve derinlemesine mühendislik bilgimizle markanızın dijital hikayesini yeniden yazıyoruz.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="bg-[#242424] rounded-lg p-6 lg:p-8 flex flex-col lg:flex-row items-center gap-6 lg:gap-10 group hover:shadow-lg hover:shadow-blue-500/10 transition-shadow duration-300"
            >
              {/* Project ID */}
              <span className="text-blue-400 text-sm font-mono tracking-wider flex-shrink-0 lg:w-16">
                ({project.id})
              </span>

              {/* Project Title */}
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight flex-shrink-0 lg:w-64">
                {project.title}
              </h2>

              {/* Project Image */}
              <div className="relative w-full lg:w-48 aspect-[16/9] lg:aspect-square flex-shrink-0 rounded-md overflow-hidden bg-gray-700">
                <Image 
                  src={project.img} 
                  alt={`${project.title} – ${project.category} projesi görseli`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project Details */}
              <div className="flex-grow space-y-2">
                <p className="text-white/60 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className="text-blue-400 text-xs font-bold uppercase tracking-wide">
                    {project.category}
                  </span>
                  <div className="w-1 h-1 bg-white/20 rounded-full" />
                  <span className="text-white/50 text-xs font-mono">
                    {project.techStack}
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <motion.a 
                href={project.ctaLink}
                className="flex-shrink-0 px-6 py-3 bg-blue-600 text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-blue-700 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Projeyi Gör <span className="text-sm">↗</span>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 text-center bg-[#121212] border-t border-white/5 px-6">
        <h3 className="text-3xl lg:text-5xl font-bold tracking-tight mb-8">
          Hazır mısınız?
        </h3>
        <Link href="/#contact" className="px-10 py-4 bg-white text-black rounded-full text-lg font-bold hover:bg-blue-600 hover:text-white transition-all duration-300">
          Projenizi Konuşalım ↗
        </Link>
      </section>
    </main>
  );
}