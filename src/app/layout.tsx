import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '东莞市海月智能科技有限公司 | HAISEN - 轻松启亮·智能操控',
  description:
    '东莞市海月智能科技有限公司 - 全球智能传感控制与应急照明解决方案提供商。专注智能传感器控制、智能应急驱动、应急照明一体化解决方案，中国首家NLC认证制造商。',
  keywords: [
    '海月智能',
    'HAISEN',
    '智能传感器',
    '应急照明',
    '应急驱动',
    '蓝牙控制',
    'HSE WISE',
    'NLC认证',
    'UL认证',
    '智能照明',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
