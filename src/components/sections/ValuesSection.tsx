'use client';

import { Rocket, Award, ShieldCheck, BrainCircuit } from 'lucide-react';

const values = [
  {
    icon: Rocket,
    title: '创新',
    subtitle: 'Innovation',
    description: '以技术创新为核心驱动，拥有多项行业首创成果：全球首款15米高舱传感器、三合一UFO可调功率色温驱动、行业首款50ft PIR高舱传感器；自主研发HSE WISE蓝牙智能控制系统；累计100+产品专利，持续在传感、应急驱动、智能控制领域实现技术突破。',
    highlights: ['全球首款15M高舱传感器', '三合一UFO可调功率色温驱动', '独家专利50ft PIR传感器', '100+产品专利'],
  },
  {
    icon: Award,
    title: '专业',
    subtitle: 'Professional Strength',
    description: '12年垂直深耕传感器控制+应急驱动+应急照明三大核心赛道；60+资深研发工程师，实现全链条自主研发设计；中国首家NLC认证并拥有专利保护的应急照明制造商；产品覆盖工业、商业、仓储、办公全场景，具备完整解决方案交付能力。',
    highlights: ['12年垂直深耕', '60+研发工程师', '中国首家NLC认证制造商', '全场景解决方案'],
  },
  {
    icon: ShieldCheck,
    title: '可靠',
    subtitle: 'Reliable Quality',
    description: '通过ISO9001:2015国际质量体系认证；获得UL、FCC、CE、NLC、DLC、WTDP全球权威认证；蓝牙产品经IEC 62384测试，实现蓝牙地址0%丢失率；产品达IP65/IP69K高防护等级，适配恶劣工业环境；全系列提供5年质保；严格符合美国NFPA 101生命安全规范。',
    highlights: ['ISO9001:2015认证', '0%蓝牙地址丢失率', 'IP65/IP69K防护等级', '5年质保'],
  },
  {
    icon: BrainCircuit,
    title: '智能',
    subtitle: 'Intelligence',
    description: '自主研发HSE WISE智能照明控制系统，支持蓝牙Mesh自组网；实现单灯/分组控制、场景模式、定时任务、日光采集、能耗监测、远程诊断、OTA升级；支持APP+遥控器+墙壁开关多模式控制；构建"传感+驱动+控制器+系统"完整智能生态。',
    highlights: ['蓝牙Mesh自组网', 'APP+遥控器+墙壁开关', 'OTA远程升级', '完整智能生态'],
  },
];

export default function ValuesSection() {
  return (
    <section id="values" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            04
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">品牌核心价值提炼</h2>
          <p className="section-subtitle">Brand Core Value Extraction</p>
        </div>

        {/* Slogan highlight */}
        <div className="rounded-2xl bg-[#0047AB] p-8 sm:p-12 mb-16 text-center text-white">
          <div className="section-num inline-flex items-center gap-2 mb-4 opacity-80">
            <span className="h-px w-8 bg-white/50" />
            05
            <span className="h-px w-8 bg-white/50" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 tracking-wide">轻松启亮 · 智能操控</h2>
          <p className="text-lg sm:text-xl opacity-90 mb-6">Easy Lighting, Smart Control</p>
          <div className="max-w-3xl mx-auto text-base sm:text-lg opacity-85 leading-relaxed">
            轻松启亮：体现产品安装简便、部署快捷、操作简单，大幅降低客户使用与维护成本。
            <br />
            智能操控：WISE直接对应HSE WISE智能系统，代表专业、智能、高效、稳定的控制能力。
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="rounded-2xl border border-slate-100 bg-white p-7 sm:p-8 shadow-sm hover:border-[#0047AB]/15 hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0047AB]/10">
                    <Icon className="h-9 w-9 text-[#0047AB]" />
                  </div>
                  <div>
                    <h3 className="card-title text-2xl">{value.title}</h3>
                    <p className="card-subtitle">{value.subtitle}</p>
                  </div>
                </div>
                <p className="body-text-lg mb-5">{value.description}</p>
                <div className="flex flex-wrap gap-2">
                  {value.highlights.map((h) => (
                    <span key={h} className="rounded-full bg-[#0047AB]/10 border border-[#0047AB]/15 px-4 py-1.5 text-[#0047AB] text-sm font-semibold">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
