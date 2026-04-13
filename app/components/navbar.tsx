'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'quienes-somos', label: 'Nosotros' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'contacto', label: 'Contacto' },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="size-6"
      aria-hidden="true"
    >
      {open ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 18 18 6M6 6l12 12"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
        />
      )}
    </svg>
  );
}

export default function Navbar() {
  const [active, setActive] = useState('inicio');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Lock body scroll when sidebar is open on mobile
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleNavClick = () => setSidebarOpen(false);

  return (
    <>
      <nav className="bg-primary sticky top-0 z-50 h-23.5">
        <div className="mx-auto flex h-full max-w-7xl items-center px-4">
          {/* Hamburger — mobile only */}
          <button
            className="text-primary-fg hover:text-brand-pink mr-4 transition-colors md:hidden"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label={sidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={sidebarOpen}
          >
            <HamburgerIcon open={sidebarOpen} />
          </button>

          {/* Logo / links — desktop */}
          <ul className="hidden w-full items-center justify-center gap-8 md:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`relative text-lg font-bold transition-colors ${
                    active === s.id
                      ? 'text-brand-pink'
                      : 'text-primary-fg hover:text-brand-pink'
                  }`}
                >
                  {s.id === 'inicio' ? (
                    <Image
                      src="/images/Barra%20marcadores.svg"
                      alt="Inicio"
                      width={32}
                      height={32}
                      className="h-12 w-12"
                    />
                  ) : (
                    s.label
                  )}
                  {active === s.id && (
                    <span className="bg-brand-pink absolute -bottom-1 left-0 h-0.5 w-full rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Logo centered on mobile */}
          <div className="flex flex-1 justify-center md:hidden">
            <a href="#inicio" onClick={handleNavClick}>
              <Image
                src="/images/Barra%20marcadores.svg"
                alt="Tortuga Squad"
                width={48}
                height={48}
                className="h-12 w-12"
              />
            </a>
          </div>
        </div>
      </nav>

      {/* Sidebar overlay — mobile only */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`bg-primary fixed top-0 left-0 z-50 flex h-full w-64 flex-col shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Menú de navegación"
      >
        {/* Sidebar header: logo + close button */}
        <div className="flex h-23.5 shrink-0 items-center justify-between px-5">
          <a
            href="#inicio"
            onClick={handleNavClick}
            className="flex items-center gap-3"
          >
            <Image
              src="/images/Barra%20marcadores.svg"
              alt="Tortuga Squad"
              width={44}
              height={44}
              className="h-11 w-11"
            />
            <span className="text-primary-fg text-sm font-extrabold leading-tight">
              Tortuga
              <br />
              Squad
            </span>
          </a>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-primary-fg hover:text-brand-pink rounded-lg p-1 transition-colors"
            aria-label="Cerrar menú"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-6"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Divider */}
        <div className="bg-white/10 mx-5 h-px shrink-0" />

        <ul className="flex flex-col gap-1 p-4 pt-3">
          {SECTIONS.filter((s) => s.id !== 'inicio').map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={handleNavClick}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                  active === s.id
                    ? 'bg-brand-pink/20 text-brand-pink'
                    : 'text-primary-fg hover:bg-white/10 hover:text-brand-pink'
                }`}
              >
                {active === s.id && (
                  <span className="bg-brand-pink h-4 w-1 shrink-0 rounded-full" />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
