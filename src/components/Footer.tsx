'use client';

import { useEffect, useState } from 'react';
import { ImageWithLightbox } from '@/components/ImageLightbox';
import { Phone, Mail, Globe, MapPin } from 'lucide-react';

export default function Footer() {
  const [year, setYear] = useState<number>(2025);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="bg-slate-50 border-t border-slate-100">
      {/* Contact CTA */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="section-title mb-3">匠心品质 · 智控未来</h2>
          <p className="section-subtitle">Craftsmanship Quality · Smartly Control the Future</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0047AB]/10 mx-auto mb-3">
              <Phone className="h-6 w-6 text-[#0047AB]" />
            </div>
            <div className="text-slate-800 font-bold mb-1" style={{ fontSize: '1.0625rem' }}>商务对接</div>
            <div className="body-text">周小姐（Evelyn）</div>
            <div className="text-[#0047AB] font-semibold mt-1" style={{ fontSize: '1.0625rem' }}>13410390591</div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0047AB]/10 mx-auto mb-3">
              <Mail className="h-6 w-6 text-[#0047AB]" />
            </div>
            <div className="text-slate-800 font-bold mb-1" style={{ fontSize: '1.0625rem' }}>电子邮箱</div>
            <div className="text-[#0047AB] font-semibold mt-1 break-all" style={{ fontSize: '1.0625rem' }}>evelyn@haisensz.com</div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0047AB]/10 mx-auto mb-3">
              <Globe className="h-6 w-6 text-[#0047AB]" />
            </div>
            <div className="text-slate-800 font-bold mb-1" style={{ fontSize: '1.0625rem' }}>官方网站</div>
            <div className="text-[#0047AB] font-semibold mt-1" style={{ fontSize: '1.0625rem' }}>www.hsesmartinc.com</div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0047AB]/10 mx-auto mb-3">
              <MapPin className="h-6 w-6 text-[#0047AB]" />
            </div>
            <div className="text-slate-800 font-bold mb-1" style={{ fontSize: '1.0625rem' }}>公司地址</div>
            <div className="body-text mt-1">东莞松湖智能谷</div>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageWithLightbox
              src="/haisen-logo-footer.png"
              alt="HAISEN"
              width={120}
              height={120}
              className="h-28 w-28 object-contain"
            />
            <div>
              <div className="text-slate-800 font-bold" style={{ fontSize: '1.0625rem' }}>东莞市海月智能科技有限公司</div>
              <div className="text-slate-400" style={{ fontSize: '0.9375rem' }}>Dongguan Haiyue Intelligent Technology Co., Ltd.</div>
            </div>
          </div>
          <div className="text-slate-400 text-center sm:text-right" style={{ fontSize: '0.9375rem' }}>
            <p>全球智能传感控制·应急照明解决方案专家</p>
            <p className="mt-1">&copy; {year} HAISEN. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
