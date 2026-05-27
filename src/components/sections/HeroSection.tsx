'use client';

import { useEffect, useState, useCallback } from 'react';
import { ZoomIn } from 'lucide-react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openLightbox = useCallback(() => setLightboxOpen(true), []);
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  if (!mounted) {
    return (
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero-bg.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/60 to-white/40" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center py-32">
          <div className="h-8 mb-6" />
          <div className="h-16 mb-6" />
          <div className="h-8 mb-8" />
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero-bg.jpg')" }} />
      {/* Light overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/70 to-white/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-white/30" />
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#0047AB]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#0047AB]/5 rounded-full blur-3xl" />
      </div>

      {/* Click to view background image - zoom icon */}
      <button
        onClick={openLightbox}
        className="absolute top-20 right-6 z-20 opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
        aria-label="查看背景大图"
      >
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-white/80 shadow-md hover:bg-white">
          <ZoomIn className="h-5 w-5 text-[#0047AB]" />
        </div>
      </button>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center py-32">
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0047AB]/20 bg-[#0047AB]/5 px-6 py-2.5 text-[#0047AB] font-semibold mb-8" style={{ fontSize: '1.0625rem' }}>
            <span className="h-2.5 w-2.5 rounded-full bg-[#0047AB] animate-pulse" />
            全球智能传感控制与应急照明解决方案提供商
          </div>
        </div>

        <h1 className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <span className="block font-extrabold text-[#0047AB] tracking-tight mb-5" style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)', lineHeight: 1.1 }}>
            东莞海月
          </span>
          <span className="block font-bold text-[#0047AB] tracking-wide mb-2" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.2 }}>
            轻松启亮 · 智能操控
          </span>
        </h1>

        <p className="animate-slide-up text-slate-500 max-w-2xl mx-auto mb-4 font-semibold" style={{ animationDelay: '0.5s', fontSize: '1.25rem' }}>
          Dongguan Haiyue: Easy Lighting, Smart Control
        </p>

        <p className="animate-slide-up text-slate-400 max-w-xl mx-auto mb-14" style={{ animationDelay: '0.6s', fontSize: '1.125rem' }}>
          东莞市海月智能科技有限公司<br />
          Dongguan Haiyue Intelligent Technology Co., Ltd.
        </p>

        <div className="animate-slide-up flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: '0.7s' }}>
          <a
            href="#company"
            className="rounded-xl bg-[#0047AB] px-10 py-4 font-bold text-white shadow-lg shadow-[#0047AB]/20 transition-all hover:bg-[#003d91] hover:shadow-xl hover:shadow-[#0047AB]/25 hover:-translate-y-0.5"
            style={{ fontSize: '1.1875rem' }}
          >
            了解更多
          </a>
          <a
            href="#products"
            className="rounded-xl border-2 border-[#0047AB]/30 bg-white px-10 py-4 font-bold text-[#0047AB] transition-all hover:bg-[#0047AB]/5 hover:-translate-y-0.5"
            style={{ fontSize: '1.1875rem' }}
          >
            产品体系
          </a>
        </div>

        {/* Stats bar */}
        <div className="animate-slide-up mt-24 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto" style={{ animationDelay: '0.9s' }}>
          {[
            { value: '12+', label: '年行业深耕' },
            { value: '100+', label: '产品专利' },
            { value: '300+', label: '员工规模' },
            { value: '60+', label: '研发工程师' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2">
          <span className="text-slate-400 text-xs font-medium">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#0047AB] to-transparent" />
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-[95vw] max-w-[1800px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-[#0047AB] font-extrabold text-xl">HAISEN前台实景</h3>
              <button
                onClick={closeLightbox}
                className="flex items-center justify-center h-10 w-10 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <span className="text-slate-600 text-xl font-bold">&times;</span>
              </button>
            </div>
            <div className="overflow-auto max-h-[calc(95vh-72px)] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-bg.jpg"
                alt="HAISEN前台实景"
                className="w-full h-auto"
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
