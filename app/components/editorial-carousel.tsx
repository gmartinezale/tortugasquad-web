'use client';

import { useRef } from 'react';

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

export type EditorialItem = {
  href: string;
  cover: string;
  title: string;
};

export default function EditorialCarousel({
  items,
}: {
  items: EditorialItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!ref.current) return;
    const amount = ref.current.clientWidth * 0.7;
    ref.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <div className="relative flex items-center gap-2 md:gap-4">
      {/* Left arrow */}
      <button
        onClick={() => scroll('left')}
        className="bg-primary text-primary-fg flex size-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110 md:size-12"
        aria-label="Anterior"
      >
        <ChevronLeft />
      </button>

      {/* Strip */}
      <div className="bg-accent min-w-0 flex-1 overflow-hidden rounded-2xl">
        <div
          ref={ref}
          className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto py-4 px-3 md:gap-4 md:py-6 md:px-4"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              aria-label={`Abrir ${item.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.cover}
                alt={item.title}
                className="h-[180px] w-auto rounded-lg shadow-md transition-transform duration-200 group-hover:scale-[1.03] md:h-[210px]"
              />
              <span className="absolute inset-0 flex items-end justify-center rounded-lg bg-black/40 pb-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#004165]">Leer →</span>
              </span>
            </a>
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
  );
}
