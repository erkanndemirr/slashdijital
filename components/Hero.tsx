'use client'
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

type PillarKey = 'web' | 'mobile' | 'custom';

const PILLARS: Record<
  PillarKey,
  {
    tag: string;
    headline: string;
    summary: string;
    speedScore: string;
    pipeline: { step: string; detail: string; status: string }[];
    chips: string[];
  }
> = {
  web: {
    tag: 'WEB & SAAS MÜHENDİSLİĞİ',
    headline: 'Yüksek Hızlı Web & Bulut Platformları',
    summary: 'SEO uyumlu, milisaniyelik tepki veren kurumsal siteler, SaaS ürünleri ve yönetim panelleri.',
    speedScore: '99/100 Perf',
    pipeline: [
      { step: '01 / Keşif & UX', detail: 'Kullanıcı akışı ve wireframes', status: 'Tamamlandı' },
      { step: '02 / Sistem Mimarisi', detail: 'API, veritabanı ve güvenlik', status: 'Aktif' },
      { step: '03 / Arayüz & Kod', detail: 'Modüler, test edilebilir yapı', status: 'Sırada' },
      { step: '04 / Yayına Alma', detail: 'Bulut dağıtımı ve izleme', status: 'Teslim' },
    ],
    chips: ['Next.js', 'TypeScript', 'REST / GraphQL', 'Cloud'],
  },
  mobile: {
    tag: 'MOBİL UYGULAMA',
    headline: 'iOS & Android İçin Akıcı Deneyimler',
    summary: 'Tek kod tabanından mağaza standartlarına tam uyumlu, bildirimli ve çevrimdışı destekli uygulamalar.',
    speedScore: '60 FPS Smooth',
    pipeline: [
      { step: '01 / Ürün Kurgusu', detail: 'Ekran akışı ve etkileşimler', status: 'Tamamlandı' },
      { step: '02 / Çekirdek Servisler', detail: 'Auth, push ve veri senkronu', status: 'Aktif' },
      { step: '03 / Cihaz Testleri', detail: 'Farklı ekran ve OS sürümleri', status: 'Sırada' },
      { step: '04 / Store Yayını', detail: 'App Store & Google Play', status: 'Teslim' },
    ],
    chips: ['React Native', 'Expo', 'Push & Realtime', 'Offline Sync'],
  },
  custom: {
    tag: 'ÖZEL YAZILIM & OTOMASYON',
    headline: 'İşletmeye Özel ERP, CRM & Entegrasyonlar',
    summary: 'Manuel iş yükünü azaltan, mevcut sistemlerinizle konuşan ve raporlama sunan özel yazılımlar.',
    speedScore: 'Tam Entegre',
    pipeline: [
      { step: '01 / Süreç Analizi', detail: 'Darboğaz ve veri akışı tespiti', status: 'Tamamlandı' },
      { step: '02 / İş Mantığı', detail: 'Yetki, stok, finans ve akışlar', status: 'Aktif' },
      { step: '03 / Entegrasyon', detail: 'ERP, ödeme ve dış servisler', status: 'Sırada' },
      { step: '04 / Eğitim & SLA', detail: 'Devir, dokümantasyon ve destek', status: 'Teslim' },
    ],
    chips: ['Özel Modüller', 'SQL / API', 'Otomasyon', 'Yedekleme'],
  },
};

const Hero: React.FC = () => {
  const [count, setCount] = useState(0);
  const [pillar, setPillar] = useState<PillarKey>('web');
  const [copied, setCopied] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const sloganWordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const metaRefs = useRef<(HTMLDivElement | null)[]>([]);

  const copyMail = () => {
    navigator.clipboard?.writeText('info@slashdijital.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      const onMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;

        gsap.to(orbRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.7,
          ease: 'power2.out',
        });

        if (cardRef.current) {
          gsap.to(cardRef.current, {
            rotateY: nx * 4.5,
            rotateX: -ny * 4.5,
            transformPerspective: 1200,
            duration: 0.65,
            ease: 'power2.out',
          });
        }
      };

      window.addEventListener('mousemove', onMove);

      tl.to({}, {
        duration: 1.05,
        onUpdate: function () {
          setCount(Math.round(this.progress() * 100));
        },
        ease: 'power3.inOut',
      })
        .to(loaderRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: 'expo.inOut',
        })
        .set(loaderRef.current, { display: 'none' })
        .fromTo(
          sloganWordsRef.current,
          { y: 42, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.8,
            stagger: 0.06,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .fromTo(
          metaRefs.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.5'
        );

      return () => {
        window.removeEventListener('mousemove', onMove);
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const current = PILLARS[pillar];

  return (
    <section
      ref={rootRef}
      className="relative w-full min-h-screen bg-white text-slate-900 overflow-hidden font-sans flex flex-col justify-between pt-20 lg:pt-24 pb-7 selection:bg-blue-600 selection:text-white"
    >
      {/* YUMUŞAK AYDINLIK ZEMİN & DOKU */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 65% 45% at 78% 18%, rgba(59, 130, 246, 0.11), transparent 70%),
            radial-gradient(ellipse 55% 45% at 15% 82%, rgba(6, 182, 212, 0.09), transparent 70%),
            radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 28px 28px',
        }}
      />

      {/* GÖZ YORMAYAN HAFİF İMLEÇ IŞIĞI */}
      <div
        ref={orbRef}
        className="hidden lg:block fixed w-[420px] h-[420px] rounded-full pointer-events-none z-0 blur-[120px] bg-sky-400/12"
        style={{ left: 0, top: 0, transform: 'translate(-50%, -50%)' }}
      />

      {/* SADE & HIZLI PRELOADER */}
      <div
        ref={loaderRef}
        aria-hidden="true"
        data-nosnippet
        className="fixed inset-0 z-[2000] bg-white flex flex-col justify-between p-7 lg:p-12 border-b border-slate-100"
      >
        <div className="flex items-center justify-between text-xs font-mono tracking-widest text-slate-400">
          <span>SLASH DİJİTAL</span>
          <span>YAZILIM &amp; DİJİTAL ÜRÜN</span>
        </div>

        <div className="my-auto flex flex-col items-center">
          <div className="text-6xl sm:text-8xl font-black tracking-tighter text-slate-900 tabular-nums">
            {count}
            <span className="text-blue-600 text-2xl sm:text-4xl align-top ml-1">%</span>
          </div>
          <div className="w-44 h-1 bg-slate-100 rounded-full overflow-hidden mt-4">
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 transition-all duration-150"
              style={{ width: `${count}%` }}
            />
          </div>
        </div>

        <div className="text-[11px] font-mono text-slate-400 text-center">
          Adana • Türkiye
        </div>
      </div>

      {/* ANA SAHNE */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 lg:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <h1 className="sr-only">
          Slash Dijital – Yazılım Geliştirme, Web Platformları, Mobil Uygulamalar ve Özel Sistemler
        </h1>

        {/* SOL BÖLÜM: SLOGAN EFEKTİ, DEĞER ÖNERMESİ VE CTA */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div
            ref={(el) => { metaRefs.current[0] = el; }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/80 border border-blue-200/70 text-blue-700 text-xs font-semibold mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>Özel Yazılım • Web • Mobil • Sistem Entegrasyonu</span>
          </div>

          {/* KADEMELİ ANİMASYONLU & GRADYAN VURGULU SLOGAN */}
          <div className="text-4xl sm:text-6xl xl:text-[64px] font-black tracking-tight leading-[1.05] text-slate-900">
            <span
              ref={(el) => { sloganWordsRef.current[0] = el; }}
              className="inline-block mr-3"
            >
              Kodla
            </span>
            <span
              ref={(el) => { sloganWordsRef.current[1] = el; }}
              className="inline-block mr-3"
            >
              sınırları
            </span>
            <span
              ref={(el) => { sloganWordsRef.current[2] = el; }}
              className="inline-block relative mr-3"
            >
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 animate-gradient-shift">
                aş,
              </span>
              <span
                aria-hidden="true"
                className="absolute -inset-x-1 bottom-1 h-3 bg-blue-500/12 rounded-sm -z-0"
              />
            </span>
            <span className="block mt-1 sm:mt-2">
              <span
                ref={(el) => { sloganWordsRef.current[3] = el; }}
                className="inline-block mr-3"
              >
                fikri
              </span>
              <span
                ref={(el) => { sloganWordsRef.current[4] = el; }}
                className="inline-block mr-3"
              >
                gerçeğe
              </span>
              <span
                ref={(el) => { sloganWordsRef.current[5] = el; }}
                className="inline-block underline decoration-blue-600/35 decoration-4 underline-offset-8"
              >
                dönüştür.
              </span>
            </span>
          </div>

          {/* NE YAPIYORUZ AÇIKLAMASI */}
          <div
            ref={(el) => { metaRefs.current[1] = el; }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed"
          >
            İşletmenizin büyüme hızına ayak uyduran{' '}
            <strong className="font-semibold text-slate-900">web platformları</strong>,{' '}
            <strong className="font-semibold text-slate-900">mobil uygulamalar</strong> ve{' '}
            <strong className="font-semibold text-slate-900">özel otomasyon sistemleri</strong>{' '}
            üretiyoruz. Temiz mimari, şeffaf süreç ve zamanında teslimat.
          </div>

          {/* AKSİYON BUTONLARI */}
          <div
            ref={(el) => { metaRefs.current[2] = el; }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#iletisim"
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-md shadow-slate-900/10 hover:bg-blue-600 transition-all duration-300"
            >
              <span>Projeni Başlat</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>

            <a
              href="#hizmetler"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-semibold hover:border-blue-300 hover:bg-blue-50/40 transition-all duration-200"
            >
              <span>Çözümleri Keşfet</span>
            </a>
          </div>

          {/* KISA GÜVEN METRİKLERİ */}
          <div
            ref={(el) => { metaRefs.current[3] = el; }}
            className="mt-9 pt-6 border-t border-slate-200/80 w-full max-w-xl grid grid-cols-3 gap-6"
          >
            <div>
              <p className="text-2xl font-black text-slate-900">Uçtan Uca</p>
              <p className="text-xs text-slate-500 mt-0.5">Tasarım, Kod &amp; Yayın</p>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">Ölçeklenebilir</p>
              <p className="text-xs text-slate-500 mt-0.5">Büyüyen Altyapı</p>
            </div>
            <div>
              <p className="text-2xl font-black text-blue-600">Hızlı Dönüş</p>
              <p className="text-xs text-slate-500 mt-0.5">Doğrudan İletişim</p>
            </div>
          </div>
        </div>

        {/* SAĞ BÖLÜM: CANLI SÜREÇ & MİMARİ KARTI */}
        <div
          ref={(el) => { metaRefs.current[4] = el; }}
          className="lg:col-span-5 relative"
        >
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-500/12 via-indigo-500/8 to-cyan-400/12 blur-2xl pointer-events-none" />

          <div
            ref={cardRef}
            className="relative rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] p-6 flex flex-col gap-5"
          >
            {/* Sekme Seçici */}
            <div className="flex items-center justify-between gap-2 bg-slate-100/90 p-1 rounded-xl">
              {(
                [
                  { id: 'web', label: 'Web & SaaS' },
                  { id: 'mobile', label: 'Mobil' },
                  { id: 'custom', label: 'Özel Yazılım' },
                ] as { id: PillarKey; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPillar(item.id)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    pillar === item.id
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Başlık & Rozet */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono font-bold tracking-wider text-blue-600">
                  {current.tag}
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                  {current.headline}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                  {current.summary}
                </p>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-700 font-mono text-[11px] font-semibold">
                {current.speedScore}
              </span>
            </div>

            {/* 4 Adımlı Teslim Akışı */}
            <div className="rounded-xl bg-slate-50/90 border border-slate-200/70 p-3.5 space-y-2.5">
              {current.pipeline.map((row, i) => (
                <div
                  key={row.step}
                  className="flex items-center justify-between gap-3 text-xs bg-white px-3 py-2 rounded-lg border border-slate-100"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-blue-600/10 text-blue-600 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <div className="truncate">
                      <span className="font-bold text-slate-800">{row.step}</span>
                      <span className="text-slate-400 mx-1.5">•</span>
                      <span className="text-slate-600">{row.detail}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-blue-600 shrink-0">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Teknoloji Etiketleri & Teklif Bağlantısı */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {current.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-mono text-[11px]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <a
                href="#iletisim"
                className="text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                Teklif iste ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ALT İLETİŞİM BARI */}
      <div
        ref={(el) => { metaRefs.current[5] = el; }}
        className="relative z-10 w-full max-w-[1360px] mx-auto px-6 lg:px-12 mt-8 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-bold text-slate-900">Slash Dijital • Adana / Türkiye</span>
          <button
            type="button"
            onClick={copyMail}
            className="font-mono hover:text-blue-600 transition-colors cursor-pointer underline decoration-slate-300 underline-offset-4"
          >
            {copied ? '✓ info@slashdijital.com kopyalandı' : 'info@slashdijital.com'}
          </button>
          <a href="tel:+905000000000" className="font-mono hover:text-slate-900 transition-colors">
            +90 (5XX) XXX XX XX
          </a>
          <a
            href="https://wa.me/905000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 hover:text-emerald-600 transition-colors"
          >
            WhatsApp İletişim ↗
          </a>
        </div>

        <a
          href="#hizmetler"
          className="text-[11px] font-semibold text-slate-400 hover:text-slate-800 transition-colors"
        >
          Aşağı in ↓
        </a>
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradientShift 5s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;