'use client';

import { ImageWithLightbox } from '@/components/ImageLightbox';
import { Cpu, BadgeCheck } from 'lucide-react';

const coreTechs = [
  '5.8GHz/10.525GHz 微波探测技术',
  '蓝牙Mesh低功耗自组网',
  '日光采集（Daylight Harvesting）',
  '0-10V无级调光',
  '双色温调节',
  '低温应急驱动',
  '无线自检测',
  '远程控制与诊断',
];

const certifications = [
  { category: '质量体系', items: ['ISO9001:2015'] },
  { category: '北美认证', items: ['UL (MCV1376)', 'FCC', 'NLC', 'DLC', 'WTDP目击测试'] },
  { category: '欧盟认证', items: ['CE'] },
  { category: '专利与可靠性', items: ['多项美国发明专利', '蓝牙地址0%丢失认证', 'Verify ID:485637'] },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            07
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">技术实力与认证体系</h2>
          <p className="section-subtitle">Technical Strength &amp; Certification System</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Core Technology */}
          <div className="rounded-2xl border border-slate-100 bg-white p-7 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0047AB]/10">
                <Cpu className="h-9 w-9 text-[#0047AB]" />
              </div>
              <div>
                <h3 className="card-title text-2xl">核心技术</h3>
                <p className="card-subtitle">Core Technology</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {coreTechs.map((tech) => (
                <div key={tech} className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-100 p-4">
                  <div className="h-2 w-2 rounded-full bg-[#0047AB] shrink-0" />
                  <span className="body-text text-slate-700">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="rounded-2xl border border-slate-100 bg-white p-7 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0047AB]/10">
                <BadgeCheck className="h-9 w-9 text-[#0047AB]" />
              </div>
              <div>
                <h3 className="card-title text-2xl">权威认证体系</h3>
                <p className="card-subtitle">Authoritative Certification System</p>
              </div>
            </div>
            <div className="space-y-5">
              {certifications.map((cert) => (
                <div key={cert.category} className="rounded-xl bg-slate-50 border border-slate-100 p-5">
                  <h4 className="text-[#0047AB] font-bold text-lg mb-3">{cert.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.items.map((item) => (
                      <span key={item} className="rounded-full bg-[#0047AB]/10 border border-[#0047AB]/15 px-4 py-1.5 text-[#0047AB] text-sm font-semibold">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certification Photo */}
        <div className="mt-8">
          <ImageWithLightbox
            src="/tech-cert-bg-new.webp"
            alt="技术实力与认证体系"
            width={1200}
            height={600}
            sizes="(max-width: 768px) 100vw, 1200px"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
