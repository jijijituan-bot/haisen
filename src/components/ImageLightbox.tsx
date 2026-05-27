'use client';

import { useState, useCallback } from 'react';
import { X, ZoomIn } from 'lucide-react';

/* ─── Shared Lightbox Modal ─── */
function LightboxModal({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-[95vw] max-w-[1800px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-[#0047AB] font-extrabold text-xl">{alt}</h3>
          <button
            onClick={onClose}
            className="flex items-center justify-center h-10 w-10 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <X className="h-5 w-5 text-slate-600" />
          </button>
        </div>
        <div className="overflow-auto max-h-[calc(95vh-72px)] bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="w-full h-auto"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Image with Lightbox (uses plain <img>) ─── */
interface ImageWithLightboxProps {
  src: string;
  alt: string;
  lightboxSrc?: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
}

export function ImageWithLightbox({ lightboxSrc, src, alt, className }: ImageWithLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <div className="relative group cursor-pointer" onClick={open}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={className} draggable={false} />
      </div>
      {isOpen && <LightboxModal src={lightboxSrc || src} alt={alt} onClose={close} />}
    </>
  );
}

/* ─── Plain <img> with Lightbox ─── */
interface ImgWithLightboxProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  lightboxSrc?: string;
}

export function ImgWithLightbox({ lightboxSrc, src, alt, className, ...rest }: ImgWithLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <div className="relative group cursor-pointer inline-block" onClick={open}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt || ''} className={className} {...rest} />
      </div>
      {isOpen && <LightboxModal src={lightboxSrc || String(src) || ''} alt={alt || ''} onClose={close} />}
    </>
  );
}

/* ─── Background Image Container with Lightbox ─── */
interface BackgroundLightboxProps {
  bgSrc: string;
  alt: string;
  children: React.ReactNode;
  className?: string;
}

export function BackgroundLightbox({ bgSrc, alt, children, className }: BackgroundLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <div className={`relative group cursor-pointer ${className || ''}`} onClick={open}>
        {children}
        <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center justify-center h-9 w-9 rounded-full bg-white/90 shadow-md hover:bg-white">
            <ZoomIn className="h-5 w-5 text-[#0047AB]" />
          </div>
        </div>
      </div>
      {isOpen && <LightboxModal src={bgSrc} alt={alt} onClose={close} />}
    </>
  );
}
