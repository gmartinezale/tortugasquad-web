'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

function ChevronLeft() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      className="size-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 19.5 8.25 12l7.5-7.5"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      className="size-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.25 4.5 7.5 7.5-7.5 7.5"
      />
    </svg>
  );
}

function XMarkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18 18 6M6 6l12 12"
      />
    </svg>
  );
}

export default function Carousel({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [itemWidthPx, setItemWidthPx] = useState<number>(0);
  const isOpen = lightboxIndex !== null;

  // Measure the scroll container to compute exact pixel width per visible item.
  // Breakpoints: <600px → 1 image + peek, <900px → 2 images, ≥900px → 3 images.
  // Using ResizeObserver avoids CSS calc() quirks inside overflow-x:auto flex containers.
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const measure = () => {
      const styles = window.getComputedStyle(container);
      const paddingX =
        parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
      const gap = parseFloat(styles.columnGap) || 12;
      const available = container.clientWidth - paddingX;
      const w = container.clientWidth;

      let itemW: number;
      if (w < 600) {
        // 1 image visible with a small peek (24px) of the next one
        itemW = available - gap - 24;
      } else if (w < 900) {
        // 2 images
        itemW = (available - gap) / 2;
      } else {
        // 3 images
        itemW = (available - 2 * gap) / 3;
      }
      setItemWidthPx(Math.floor(itemW));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    if (!ref.current) return;
    const amount = ref.current.clientWidth * 0.7;
    ref.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) =>
          i !== null ? (i - 1 + images.length) % images.length : null,
        );
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, images.length]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <div className="relative flex items-center gap-2 md:gap-4">
        {/* Left arrow */}
        <button
          onClick={() => scroll('left')}
          className="bg-primary text-primary-fg flex size-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110 md:size-12"
          aria-label="Anterior"
        >
          <ChevronLeft />
        </button>

        {/* Pink strip with scrollable images */}
        <div className="bg-accent min-w-0 flex-1 overflow-hidden rounded-2xl">
          <div
            ref={ref}
            className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto py-4 md:gap-4 md:py-6"
          >
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setLightboxIndex(i)}
                style={itemWidthPx ? { width: `${itemWidthPx}px` } : undefined}
                className="relative aspect-4/3 shrink-0 snap-start overflow-hidden rounded-lg cursor-zoom-in"
                aria-label={`Ver ${alt} ${i + 1}`}
              >
                <Image
                  src={src}
                  alt={`${alt} ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  sizes="33vw"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll('right')}
          className="bg-primary text-primary-fg flex size-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110 md:size-12"
          aria-label="Siguiente"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${alt}`}
        >
          {/* Close button */}
          <button
            className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
            onClick={() => setLightboxIndex(null)}
            aria-label="Cerrar galería"
          >
            <XMarkIcon />
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors md:size-14"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) =>
                i !== null ? (i - 1 + images.length) % images.length : null,
              );
            }}
            aria-label="Imagen anterior"
          >
            <ChevronLeft />
          </button>

          {/* Full image */}
          <div
            className="relative mx-16 flex max-h-[90vh] max-w-[calc(100vw-8rem)] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightboxIndex]}
              alt={`${alt} ${lightboxIndex + 1}`}
              width={1400}
              height={1050}
              className="max-h-[90vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              priority
            />
          </div>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors md:size-14"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) =>
                i !== null ? (i + 1) % images.length : null,
              );
            }}
            aria-label="Siguiente imagen"
          >
            <ChevronRight />
          </button>

          {/* Counter */}
          <p className="absolute bottom-4 text-sm text-white/60">
            {lightboxIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
