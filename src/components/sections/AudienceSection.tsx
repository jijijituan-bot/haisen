'use client';

import { Users, Building, MapPinned, ListChecks } from 'lucide-react';

const customerGroups = [
  {
    icon: Building,
    title: '照明灯具制造商',
    description: '高舱灯、面板灯、筒灯、线性灯、UFO高舱灯、应急灯具专业生产企业',
  },
  {
    icon: Users,
    title: '智能照明系统集成商',
    description: '工业、商业、仓储、办公场景整体智能照明方案服务商',
  },
  {
    icon: MapPinned,
    title: '北美渠道商/工程商/品牌方',
    description: '需要UL/NLC/DLC认证、可提供本地化服务的合规产品供应商',
  },
  {
    icon: ListChecks,
    title: '建筑与照明解决方案提供商',
    description: '工业地产、物流园区、商业建筑照明与应急系统整体服务商',
  },
];

const scenarios = [
  {
    title: '高天棚仓库、大型物流中心、工业厂房',
    tags: ['高位安装', '远距离感应', '节能调光', '应急保障'],
  },
  {
    title: '商业办公、购物中心、写字楼',
    tags: ['日光感应', '智能分组', '场景控制', '远程管理'],
  },
  {
    title: '停车场、体育馆、交通枢纽',
    tags: ['大面积覆盖', '人感自动控制', '断电应急', '长期稳定运行'],
  },
  {
    title: '面板灯/筒灯/线性灯/UFO高舱灯配套',
    tags: ['小型化', '易安装', '标准接口', '高兼容性'],
  },
];

const needs = [
  '智能感应 + 节能控制 + 远程管理一体化解决方案',
  '高位安装、远距离、高稳定性传感设备',
  'UL/CE/NLC/DLC 全球通行认证，满足国际市场准入要求',
  '安装简便、布线简单、支持无线控制',
  '工业级品质、高防护等级、高低温适配、5年质保',
  '蓝牙APP控制、分组管理、场景模式、能耗监测',
  '应急驱动 + 常规驱动二合一、自检测、断电自动应急',
];

export default function AudienceSection() {
  return (
    <section id="audience" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-num inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#0047AB]" />
            03
            <span className="h-px w-8 bg-[#0047AB]" />
          </div>
          <h2 className="section-title mb-3">目标受众定位提炼</h2>
          <p className="section-subtitle">Target Audience Positioning &amp; Refinement</p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 text-center">核心客户群体</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {customerGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-sm hover:border-[#0047AB]/20 hover:shadow-md transition-all">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0047AB]/10 mx-auto mb-5">
                    <Icon className="h-10 w-10 text-[#0047AB]" />
                  </div>
                  <h4 className="card-title mb-3">{group.title}</h4>
                  <p className="body-text">{group.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 text-center">核心应用场景</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {scenarios.map((scenario) => (
              <div key={scenario.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                <h4 className="card-title mb-4">{scenario.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {scenario.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#0047AB]/10 border border-[#0047AB]/15 px-4 py-1.5 text-[#0047AB] text-sm font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 text-center">客户核心需求</h3>
          <div className="rounded-2xl border border-slate-100 bg-white p-8 sm:p-10 shadow-sm">
            <div className="grid sm:grid-cols-2 gap-5">
              {needs.map((need, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0047AB] text-white text-sm font-bold">
                    {idx + 1}
                  </div>
                  <p className="body-text">{need}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
