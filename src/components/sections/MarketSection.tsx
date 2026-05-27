'use client';

import { Wifi, Zap, Shield, MapPin, Layers, Thermometer } from 'lucide-react';

const trends = [
  {
    icon: Wifi,
    title: '智能照明向网络化、物联网化升级',
    subtitle: 'Networking & IoT Integration',
    description: '全球智能照明控制系统加速向网络化、智能化、物联网融合发展，蓝牙Mesh成为工业与商业照明主流技术，具备低功耗、自组网、易部署、低成本等优势。',
  },
  {
    icon: Zap,
    title: '传感器控制市场高速爆发',
    subtitle: 'Rapid Boom in Sensor Control',
    description: '高位远距离探测、日光采集、0-10V智能调光、宽电压适配成为行业刚需，高天棚仓库、工业厂房、物流中心等场景需求显著提升。',
  },
  {
    icon: Shield,
    title: '应急照明安全标准持续收紧',
    subtitle: 'Safety Standards Tightening',
    description: 'UL、CE、NFPA 101、NLC、DLC认证成为市场准入硬性门槛，拥有完整认证与专利保护的企业占据行业主导地位。',
  },
  {
    icon: MapPin,
    title: '北美成为核心增量市场',
    subtitle: 'North America Core Market',
    description: '北美对NLC认证智能照明控制系统需求快速增长，HAISEN作为中国首家专利保护NLC上市制造商，具备稀缺竞争优势。',
  },
  {
    icon: Layers,
    title: '行业向一体化解决方案转型',
    subtitle: 'Integrated Solutions Trend',
    description: '客户更倾向选择集传感器、应急驱动、智能控制于一体的一站式供应商，与HAISEN业务结构高度匹配。',
  },
  {
    icon: Thermometer,
    title: '应急驱动向低温、无线、集成化升级',
    subtitle: 'Low Temperature & Wireless Upgrade',
    description: '应急驱动产品向低温型、无线控制、自检测、集成化方向发展，HAISEN全系列产品顺应技术趋势。',
  },
];

export default function MarketSection() {
  return (
    <section id="market" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            02
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">品牌市场趋势分析</h2>
          <p className="section-subtitle">Brand &amp; Market Trend Analysis</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.map((trend) => {
            const Icon = trend.icon;
            return (
              <div
                key={trend.title}
                className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm hover:shadow-md hover:border-[#0047AB]/15 transition-all hover:-translate-y-1"
              >
                <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-xl bg-[#0047AB]/10 mb-5">
                  <Icon className="h-9 w-9 text-[#0047AB]" />
                </div>
                <h3 className="card-title mb-1">{trend.title}</h3>
                <p className="card-subtitle mb-3">{trend.subtitle}</p>
                <p className="body-text">{trend.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
