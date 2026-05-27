'use client';

import { ImageWithLightbox, BackgroundLightbox } from '@/components/ImageLightbox';
import { Lightbulb, Building2, Globe, Clock } from 'lucide-react';

const timeline = [
  { year: '2013', text: '3月成立HAISEN工厂，启动传感器控制与驱动产品研发' },
  { year: '2016', text: '7月正式启动HAISEN品牌全球化运营' },
  { year: '2018', text: '8月推出行业首款15M高舱传感器，打破行业传统设计' },
  { year: '2019', text: '8月推出三合一UFO驱动器并获得发明专利；10月推出120-347VAC微波/PIR可互换传感器' },
  { year: '2021', text: '10月推出首款12VDC应急UFO高舱灯；12月推出UL版本应急LED驱动器' },
  { year: '2022', text: '11月应急LED驱动获得发明专利授权' },
  { year: '2023', text: '3月应急LED驱动取得UL认证与发明专利认证；6月成为NLC认证制造商；12月开发冷款应急驱动器' },
  { year: '2024', text: '4月推出CE版本应急驱动器；6月成立泰国工厂；8月发布自主蓝牙控制系统HSE WISE；10月成立美国服务中心；12月HSE WISE系统在NLC平台发布' },
  { year: '2025', text: '2月推出独家专利50ft PIR高舱传感器' },
];

const globalLayout = [
  {
    icon: Building2,
    title: '中国总部',
    subtitle: '东莞松湖智能谷',
    description: '负责智能传感器、智能应急驱动、大功率驱动电源的核心研发、生产与全球运营管理',
    detail: '8000㎡自有产业园',
  },
  {
    icon: Globe,
    title: '泰国工厂',
    subtitle: '2024年7月启用',
    description: '距曼谷机场1小时、曼谷港2小时，海外核心生产基地',
    detail: '180,000平方英尺',
  },
  {
    icon: Lightbulb,
    title: '美国服务中心',
    subtitle: '2024年10月落地',
    description: '距休斯敦机场35分钟车程，提供北美本地化技术支持、项目对接与售后服务',
    detail: '本地化服务',
  },
];

export default function CompanySection() {
  return (
    <section id="company" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            01
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">公司概况与全球布局</h2>
          <p className="section-subtitle">Company Profile &amp; Global Layout</p>
        </div>

        {/* Company Info */}
        <div className="rounded-2xl border border-slate-100 bg-white p-8 sm:p-10 mb-12 shadow-sm">
          <div className="flex items-start gap-4 mb-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0047AB]/10">
              <Lightbulb className="h-9 w-9 text-[#0047AB]" />
            </div>
            <div>
              <h3 className="card-title text-2xl mb-1">企业基本信息</h3>
              <p className="text-slate-400 text-sm">Basic Corporate Information</p>
            </div>
          </div>
          <p className="body-text-lg pl-0 sm:pl-[4.5rem] mb-6">
            HAISEN成立于2013年3月，是国家级高新技术企业、国家级专精特新企业，通过ISO9001:2015认证，专注智能传感器控制与应急产品领域。公司集研发、生产、销售、服务于一体，是中国首家获得NLC认证并拥有专利保护的应急照明制造商，面向全球提供智能传感控制、智能应急驱动、应急照明一体化解决方案。
          </p>
          <div className="pl-0 sm:pl-[4.5rem]">
            <ImageWithLightbox src="/company-info-bg-new.webp" alt="企业实景" className="w-full rounded-xl" />
          </div>
        </div>

        {/* Headquarters */}
        <div className="rounded-2xl border border-slate-100 bg-white p-8 sm:p-10 mb-12 shadow-sm">
          <div className="flex items-start gap-4 mb-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0047AB]/10">
              <Building2 className="h-9 w-9 text-[#0047AB]" />
            </div>
            <div>
              <h3 className="card-title text-2xl mb-1">总部与规模实力</h3>
              <p className="text-slate-400 text-sm">Headquarters &amp; Scale Strength</p>
            </div>
          </div>
          <p className="body-text-lg pl-0 sm:pl-[4.5rem] mb-6">
            中国总部位于东莞松湖智能谷，拥有8000㎡自有产业园，配备研发中心、标准化生产线、DIP车间及品质检测中心。
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pl-0 sm:pl-[4.5rem]">
            {[
              { value: '300+', label: '员工' },
              { value: '60+', label: '研发工程师' },
              { value: '100+', label: '产品专利' },
              { value: '8000㎡', label: '产业园' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-slate-50 border border-slate-100 p-5 text-center">
                <div className="text-3xl font-extrabold text-[#0047AB]">{item.value}</div>
                <div className="stat-label mt-2">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Layout */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1">全球三大布局</h3>
            <p className="text-slate-400 text-sm">Three Global Layouts</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {globalLayout.map((item, index) => {
              const Icon = item.icon;
              return (
                <BackgroundLightbox
                  key={item.title}
                  bgSrc={index === 0 ? '/company-hq.jpg' : index === 1 ? '/thailand-factory.png' : '/us-service.png'}
                  alt={item.title}
                  className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:border-[#0047AB]/20 hover:shadow-md transition-all relative p-0"
                >
                  <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: index === 0 ? "url('/company-hq.jpg')" : index === 1 ? "url('/thailand-factory.png')" : "url('/us-service.png')" }} />
                    <div className="absolute inset-0 bg-white/70" />
                  </div>
                  <div className="relative z-10 p-7 text-[#0047AB]">
                    <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-xl mb-5 bg-[#0047AB]/10">
                      <Icon className="h-9 w-9 text-[#0047AB]" />
                    </div>
                    <h4 className="card-title mb-1 text-[#0047AB] text-2xl font-extrabold">{item.title}</h4>
                    <p className="card-subtitle mb-3 text-[#0047AB]/70 font-semibold">{item.subtitle}</p>
                    <p className="body-text mb-4 text-slate-800 font-medium">{item.description}</p>
                    <div className="inline-block rounded-full px-4 py-2 text-base font-bold bg-[#0047AB] text-white">
                      {item.detail}
                    </div>
                  </div>
                </BackgroundLightbox>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="h-8 w-8 text-[#0047AB]" />
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800">发展历程</h3>
            </div>
            <p className="text-slate-400 text-sm">Development History</p>
          </div>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#0047AB]/40 via-[#0047AB]/20 to-transparent" />
            <div className="space-y-6">
              {timeline.map((item, idx) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-4 sm:gap-0 ${
                    idx % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-1 h-3 w-3 rounded-full border-2 border-[#0047AB] bg-white z-10" />
                  <div className={`w-full sm:w-1/2 ${idx % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8 sm:text-left'} pl-10 sm:pl-0`}>
                    <div className="rounded-xl border border-slate-100 bg-white p-5 inline-block shadow-sm">
                      <div className="text-[#0047AB] font-extrabold text-base mb-1">{item.year}</div>
                      <p className="body-text">{item.text}</p>
                    </div>
                  </div>
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
