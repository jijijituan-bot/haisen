'use client';

import { Eye, Trophy, Factory, Headphones, Cpu, ShieldCheck } from 'lucide-react';
import { BackgroundLightbox } from '@/components/ImageLightbox';

const competencies = [
  {
    icon: Trophy,
    title: '技术首创优势',
    description: '多项行业第一产品，100+专利支撑，持续引领行业技术方向',
  },
  {
    icon: ShieldCheck,
    title: '全认证合规优势',
    description: '覆盖全球主流市场权威认证，项目准入无障碍',
  },
  {
    icon: Factory,
    title: '全球化产能优势',
    description: '中国总部+泰国工厂双基地制造，全球供应稳定',
  },
  {
    icon: Headphones,
    title: '本地化服务优势',
    description: '美国服务中心就近支持，响应快速、服务高效',
  },
  {
    icon: Cpu,
    title: '全场景智能生态',
    description: 'HSE WISE系统软硬一体，一站式解决方案能力',
  },
  {
    icon: Eye,
    title: '极致可靠品质',
    description: '工业级设计、高防护等级、5年质保、0通讯丢失',
  },
];

export default function VisionSection() {
  return (
    <section id="vision" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            08
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">品牌愿景与核心竞争力</h2>
          <p className="section-subtitle">Brand Vision &amp; Core Competencies</p>
        </div>

        {/* Vision */}
        <BackgroundLightbox
          bgSrc="/vision-bg.jpg"
          alt="品牌愿景"
          className="rounded-2xl border border-slate-100 p-8 sm:p-10 mb-12 shadow-sm overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/vision-bg.jpg')" }} />
          <div className="absolute inset-0 bg-white/75" />
          <div className="relative z-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0047AB]/10">
                <Eye className="h-9 w-9 text-[#0047AB]" />
              </div>
              <div>
                <h3 className="card-title text-2xl mb-1">品牌愿景</h3>
                <p className="card-subtitle">Brand Vision</p>
              </div>
            </div>
            <p className="body-text-lg pl-0 sm:pl-[4.5rem]">
              HAISEN以技术创新为根基，以全球市场为方向，持续深耕智能传感控制与应急照明领域，不断推出符合全球认证、稳定可靠、智能便捷的产品与解决方案；致力于成为全球领先、客户首选、拥有核心专利与完整认证体系的传感器控制及应急照明解决方案提供商，以智能科技推动照明行业升级，以可靠品质守护生命与财产安全，推动全球智能照明与应急系统向更高效、更稳定、更智能、更安全方向发展。
            </p>
          </div>
        </BackgroundLightbox>

        {/* Competencies */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 text-center">核心竞争力</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {competencies.map((comp) => {
              const Icon = comp.icon;
              return (
                <div key={comp.title} className="rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-sm hover:border-[#0047AB]/20 hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0047AB]/10 mx-auto mb-5">
                    <Icon className="h-10 w-10 text-[#0047AB]" />
                  </div>
                  <h4 className="card-title text-lg mb-3">{comp.title}</h4>
                  <p className="body-text">{comp.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
