'use client';

import { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { ImgWithLightbox } from '../ImageLightbox';

const hseSeriesProducts = [
  { model: 'HSE-BSP21L-2', detailImage: '/product-hse-bsp21l2.png' },
  { model: 'HSE-SM3L-5', detailImage: '/product-hse-sm3l5.png' },
  { model: 'HSE-SM4L-5', detailImage: '/product-hse-sm4l5.png' },
  { model: 'HSE-SP1H-1', detailImage: '/product-hse-sp1h1.png' },
  { model: 'HSE-SP2L-5', detailImage: '/product-hse-sp2l5.png' },
  { model: 'HSE-SP5L-5', detailImage: '/product-hse-sp5l5.png' },
  { model: 'HSE-SP5L-5-2A', detailImage: '/product-hse-sp5l5-2a.png' },
  { model: 'HSE-SP7L-5', detailImage: '/product-hse-sp7l5.png' },
  { model: 'HSE-SP8L-5', detailImage: '/product-hse-sp8l5.png' },
  { model: 'HSE-SP9H', detailImage: '/product-hse-sp9h.png' },
  { model: 'HSE-SP11H', detailImage: '/product-hse-sp11h.png' },
  { model: 'HSE-SP19H', detailImage: '/product-hse-sp19h.png' },
  { model: 'HSE-SP20L', detailImage: '/product-hse-sp20l.png' },
];

const hsePowerProducts = [
  { model: 'HSE-EDA', detailImage: '/product-hse-eda.png' },
  { model: 'HSE-EIA', detailImage: '/product-hse-eia.png' },
  { model: 'HSE-EIB', detailImage: '/product-hse-eib.png' },
  { model: 'HSE-EIH', detailImage: '/product-hse-eih.png' },
  { model: 'HSE-EII', detailImage: '/product-hse-eii.png' },
  { model: 'HSE-EOC', detailImage: '/product-hse-eoc.png' },
  { model: 'HSE-EOG', detailImage: '/product-hse-eog.png' },
  { model: 'HSE-EOI', detailImage: '/product-hse-eoi.png' },
];

export default function ProductsSection() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxTitle, setLightboxTitle] = useState('');

  const openLightbox = (image: string, title: string) => {
    setLightboxImage(image);
    setLightboxTitle(title);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    setLightboxTitle('');
  };

  return (
    <section id="products" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            06
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">产品体系完整介绍</h2>
          <p className="section-subtitle">Comprehensive Introduction to Product System</p>
        </div>

        <div className="mb-10">
          <ImgWithLightbox src="/product-section-bg.webp" alt="产品体系完整介绍" className="w-full rounded-xl" />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* HSE系列产品 */}
          <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm hover:border-[#0047AB]/15 hover:shadow-md transition-all">
            <div className="bg-[#0047AB] px-7 py-5">
              <h3 className="text-white font-extrabold text-2xl">HSE系列产品</h3>
              <p className="text-white/70 text-sm mt-1">HSE Series Products · 13个系列</p>
            </div>
            <div className="p-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {hseSeriesProducts.map((item, idx) => (
                  <div
                    key={item.model}
                    className="rounded-xl bg-slate-50 border border-slate-100 p-4 transition-all flex items-center gap-3 hover:border-[#0047AB]/30 hover:bg-[#0047AB]/5 hover:shadow-sm cursor-pointer group"
                    onClick={() => item.detailImage && openLightbox(item.detailImage, item.model)}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0047AB]/10 text-[#0047AB] font-extrabold text-sm">
                      {idx + 1}
                    </span>
                    <span className="text-slate-800 font-bold text-base flex-1">{item.model}</span>
                    <ZoomIn className="h-4 w-4 text-slate-300 group-hover:text-[#0047AB] transition-colors shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* HSE-电源 */}
          <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm hover:border-[#0047AB]/15 hover:shadow-md transition-all">
            <div className="bg-[#0047AB] px-7 py-5">
              <h3 className="text-white font-extrabold text-2xl">HSE-电源</h3>
              <p className="text-white/70 text-sm mt-1">HSE Power Series · 8个系列</p>
            </div>
            <div className="p-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {hsePowerProducts.map((item, idx) => (
                  <div
                    key={item.model}
                    className={`rounded-xl bg-slate-50 border border-slate-100 p-4 flex items-center gap-3 transition-all ${item.detailImage ? 'hover:border-[#0047AB]/30 hover:bg-[#0047AB]/5 hover:shadow-sm cursor-pointer group' : ''}`}
                    onClick={() => item.detailImage && openLightbox(item.detailImage, item.model)}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0047AB]/10 text-[#0047AB] font-extrabold text-sm">
                      {idx + 1}
                    </span>
                    <span className="text-slate-800 font-bold text-base flex-1">{item.model}</span>
                    {item.detailImage && <ZoomIn className="h-4 w-4 text-slate-300 group-hover:text-[#0047AB] transition-colors shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 灯箱弹窗 */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col"
            style={{ width: '95vw' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-[#0047AB] font-extrabold text-xl">{lightboxTitle} 详情</h3>
              <button
                onClick={closeLightbox}
                className="rounded-full p-2 hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImage}
                alt={`${lightboxTitle} 详情`}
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
