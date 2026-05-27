'use client';

import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { ImgWithLightbox } from '@/components/ImageLightbox';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: '公司概况', href: '#company' },
  { label: '市场趋势', href: '#market' },
  { label: '受众定位', href: '#audience' },
  { label: '品牌价值', href: '#values' },
  { label: '产品体系', href: '#products' },
  { label: '技术认证', href: '#technology' },
  { label: '品牌愿景', href: '#vision' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-md' : 'bg-transparent'
      }`}
      style={{ backdropFilter: scrolled ? 'blur(20px)' : 'none' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <div className="flex items-center">
            <a href="#hero" className="hidden sm:block" onClick={(e) => handleNavClick(e, '#hero')}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/haisen-logo.png" alt="HAISEN" className="h-14 sm:h-16 w-auto object-contain" draggable={false} />
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeSection === item.href
                    ? 'text-[#0047AB] bg-[#0047AB]/10'
                    : 'text-slate-600 hover:text-[#0047AB] hover:bg-slate-50'
                }`}
                style={{ fontSize: '1.0625rem' }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="rounded-lg bg-[#0047AB] px-6 py-2.5 font-bold text-white transition-all hover:bg-[#003d91] hover:shadow-lg"
              style={{ fontSize: '1.0625rem' }}
            >
              联系我们
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-[#0047AB] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 border-t border-slate-100 shadow-lg" style={{ backdropFilter: 'blur(20px)' }}>
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block px-4 py-3 rounded-lg font-medium transition-all ${
                  activeSection === item.href
                    ? 'text-[#0047AB] bg-[#0047AB]/10'
                    : 'text-slate-600 hover:text-[#0047AB] hover:bg-slate-50'
                }`}
                style={{ fontSize: '1.0625rem' }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="block px-4 py-3 rounded-lg bg-[#0047AB] text-white font-bold text-center mt-2"
              style={{ fontSize: '1.0625rem' }}
            >
              联系我们
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
