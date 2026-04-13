import Image from 'next/image';
import Navbar from './components/navbar';
import Carousel from './components/carousel';
import EditorialCarousel from './components/editorial-carousel';

/* ─────────────────────────────────────────────
   Image paths (URL-encoded for spaces)
   ───────────────────────────────────────────── */

const QUIENES_SOMOS_IMAGES = [
  '/images/quienes-somos/1.jpg',
  '/images/quienes-somos/2.jpg',
];

const TORTUFERIAS_IMAGES = Array.from(
  { length: 14 },
  (_, i) => `/images/tortuferias/Tortuferia%20(${i + 1}).jpg`,
);

const TORTUMINIFERIAS_IMAGES = [
  1, 4, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
].map((n) => `/images/tortuminiferias/Tortuminiferia%20(${n}).jpg`);

const INCUBA_IMAGES = Array.from(
  { length: 9 },
  (_, i) => `/images/incuba/INCUBA%20(${i + 1}).jpg`,
);

const TALLERES_IMAGES = Array.from(
  { length: 8 },
  (_, i) => `/images/talleres/Talleres%20(${i + 1}).jpg`,
);

const CHARLAS_IMAGES = Array.from(
  { length: 3 },
  (_, i) => `/images/charlas/charlas%20(${i + 1}).jpg`,
);

const CHARLAS_TALLERES_IMAGES = [...TALLERES_IMAGES, ...CHARLAS_IMAGES];

/* ─────────────────────────────────────────────
   Section title component
   ───────────────────────────────────────────── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-accent mb-10 text-center text-3xl font-extrabold tracking-tight md:text-5xl">
      {children}
    </h2>
  );
}

function SubSectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-foreground mb-6 text-center text-xs font-bold tracking-[0.18em] uppercase md:text-sm">
      {children}
    </h3>
  );
}

/* ─────────────────────────────────────────────
   Hero
   ───────────────────────────────────────────── */

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-6 py-16 md:py-24"
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[auto_2fr_1fr]">
        {/* Hero image */}
        <div className="relative hidden justify-start md:flex">
          <div className="relative h-[640px] w-[380px]">
            <Image
              src="/images/TORTUMASHE_PENDON.png"
              alt="Tortuga Squad mascot"
              fill
              className="object-contain object-bottom drop-shadow-xl"
              priority
            />
          </div>
        </div>

        {/* Text side */}
        <div>
          <h1 className="min-w-140 text-brand-pink mb-4 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Tortuga Squad
          </h1>
          <p className="text-foreground max-w-lg text-base leading-relaxed md:text-lg">
            Somos una comunidad de arte y entretenimiento creada para compartir,
            aprender y encontrarnos entre quienes amamos la ilustración.
          </p>
          <p className="text-foreground mt-3 max-w-lg text-base leading-relaxed md:text-lg">
            Dibujar no es solo crear, sino también conectar. Si quieres ver lo
            que hacemos, inspirarte y ser parte de este espacio, te invitamos a
            seguirnos y acompañarnos a seguir creando.
          </p>
          <a
            href="#quienes-somos"
            className="bg-brand-pink mt-8 inline-block rounded-full px-8 py-3 font-bold text-white transition-opacity hover:opacity-90"
          >
            Conoce más →
          </a>
        </div>

        {/* IG Embed */}
        <div className="flex justify-center md:justify-end">
          <div className="flex size-64 items-center justify-center md:size-80">
            <rssapp-carousel id="mwZvDLkiOzXyk48A"></rssapp-carousel>
            <script
              src="https://widget.rss.app/v1/carousel.js"
              type="text/javascript"
              async
            ></script>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   ¿Quiénes somos?
   ───────────────────────────────────────────── */

function QuienesSomos() {
  return (
    <section id="quienes-somos" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>¿Quiénes somos?</SectionTitle>

        {/* Content block: single 2-col grid */}
        <div className="mb-16 grid items-start gap-8 md:grid-cols-[1fr_1fr]">
          {/* Left: large image spanning full height */}
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-brand-pink md:row-span-2">
            <Image
              src={QUIENES_SOMOS_IMAGES[0]}
              alt="Quiénes somos"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Right top: text */}
          <p className="text-foreground text-base font-bold leading-relaxed md:text-lg">
            Tortuga Squad nace en febrero de 2019 desde una necesidad de tener
            un espacio seguro para reunirnos a dibujar, compartir y conectar con
            otras personas. Comenzó con juntas entre pocas personas que fue
            creciendo de a poco y transformándose en una comunidad llena de
            ideas. El nombre también refleja ese origen: “Tortuga” surge de una
            coincidencia entre dos de sus fundadores que tenían tortugas de
            mascotas, y “Squad” que aparece naturalmente al tratarse de un grupo
            unido por un mismo interés.
          </p>

          {/* Right bottom: smaller image + text side by side */}
          <div className="flex items-start gap-5">
            <div className="relative aspect-[4/3] w-44 shrink-0 overflow-hidden rounded-xl border-2 border-brand-pink md:w-56">
              <Image
                src={QUIENES_SOMOS_IMAGES[1]}
                alt="Quiénes somos"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 176px, 224px"
              />
            </div>
            <p className="text-foreground text-sm font-bold leading-relaxed md:text-base">
              Con el tiempo, hemos ido creando distintos espacios para seguir
              compartiendo. Nuestras “TortuJuntas” son encuentros abiertos donde
              nos reunimos a dibujar y compartir. También hemos realizado
              talleres en ferias de ilustración, colegios y universidades,
              aparte de cursos gratuitos a través de nuestro Discord, donde
              constantemente proponemos retos y actividades. Además, hemos
              impulsado proyectos propios como la “Tortucon”, la primera feria
              de ilustración en Minecraft, y la “TortuFeria”, nuestra feria
              presencial, cuya primera edición se realizó en diciembre de 2023 y
              la “TortuMiniFeria”.
            </p>
          </div>
        </div>

        {/* Conoce nuestro equipo — carousel placeholder */}
        <SubSectionTitle>Conoce nuestro equipo</SubSectionTitle>

        <Carousel images={QUIENES_SOMOS_IMAGES} alt="Equipo" />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Portafolio
   ───────────────────────────────────────────── */

function Portafolio() {
  return (
    <section id="portafolio" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Portafolio</SectionTitle>

        {/* Behance embed placeholder */}
        <div className="bg-accent flex aspect-[16/7] w-full items-center justify-center overflow-hidden rounded-3xl">
          {/* Replace with Behance embed */}
          <span className="text-accent-fg text-4xl font-extrabold tracking-wider md:text-7xl lg:text-8xl">
            BEHANCE
          </span>
        </div>

        <p className="text-foreground mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed md:text-base">
          Si quieres conocer en detalle nuestros proyectos, procesos y
          resultados, te invitamos a visitar nuestro Behance. Allí compartimos
          parte del trabajo que hemos desarrollado mostrando lo que hacemos
          desde adentro y cómo cada idea va tomando forma.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Eventos
   ───────────────────────────────────────────── */

function Eventos() {
  return (
    <section id="eventos" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Eventos</SectionTitle>

        {/* Tortuferias */}
        <div className="mb-16">
          <SubSectionTitle>Tortuferias</SubSectionTitle>
          <Carousel images={TORTUFERIAS_IMAGES} alt="Tortuferia" />
          <p className="text-foreground mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed md:text-base">
            Feria de ilustración donde se reúnen diversos artistas y proyectos
            creativos. Este evento combina una experiencia de exhibición y
            venta, junto a actividades como talleres y dinámicas pensadas para
            el público, generando una instancia cercana para recorrer, descubrir
            y conectar con el trabajo de distintos creadores.
          </p>
        </div>

        {/* TortuMiniferias */}
        <div>
          <SubSectionTitle>TortuMiniferias</SubSectionTitle>
          <Carousel images={TORTUMINIFERIAS_IMAGES} alt="TortuMiniferia" />
          <p className="text-foreground mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed md:text-base">
            Ferias de ilustración y handmade en un formato más pequeño,
            realizadas en la Universidad Alberto Hurtado. Son encuentros más
            frecuentes y cercanos, pensados para dar visibilidad tanto a
            artistas de la comunidad universitaria como a creadores externos,
            generando un espacio accesible para mostrar, recorrer y conectar.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Proyectos
   ───────────────────────────────────────────── */

function Proyectos() {
  const subSections = [
    {
      title: 'Incuba',
      images: INCUBA_IMAGES,
      alt: 'Incuba',
      description:
        'Tortuga Squad es parte de Incuba, una instancia que orienta, acompaña y financia diversos proyectos dentro de la comunidad universitaria. ',
    },
    {
      title: 'Talleres y charlas',
      images: CHARLAS_TALLERES_IMAGES,
      alt: 'Talleres y charlas',
      description:
        'En Tortuga Squad hemos realizado distintos talleres y charlas para todas las edades, en eventos, universidades y actualmente también en colegios. Estos espacios están pensados como instancias prácticas y cercanas, donde quienes participan pueden explorar técnicas, desarrollar habilidades y potenciar su creatividad a través del dibujo y la ilustración.',
    },
  ];

  return (
    <section id="proyectos" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Proyectos</SectionTitle>

        <div className="space-y-16">
          {subSections.map((sub) => (
            <div key={sub.title}>
              <SubSectionTitle>{sub.title}</SubSectionTitle>
              <Carousel images={sub.images} alt={sub.alt} />
              <p className="text-foreground mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed md:text-base">
                {sub.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Editorial
   ───────────────────────────────────────────── */

const EDITORIAL_FEATURED = {
  href: 'https://heyzine.com/flip-book/b8c2c387b5.html',
  cover: 'https://cdnc.heyzine.com/flip-book/cover/b8c2c387b5.jpg',
  title: 'Revista editorial — edición principal',
};

const EDITORIAL_SMALL = [
  {
    href: 'https://heyzine.com/flip-book/4e99d7ee4b.html',
    cover: 'https://cdnc.heyzine.com/flip-book/cover/4e99d7ee4b.jpg',
    title: 'Revista editorial 2',
  },
  {
    href: 'https://heyzine.com/flip-book/82ed816005.html',
    cover: 'https://cdnc.heyzine.com/flip-book/cover/82ed816005.jpg',
    title: 'Revista editorial 3',
  },
  {
    href: 'https://heyzine.com/flip-book/465757382e.html',
    cover: 'https://cdnc.heyzine.com/flip-book/cover/465757382e.jpg',
    title: 'Revista editorial 4',
  },
];

function Editorial() {
  return (
    <section id="editorial" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Editorial</SectionTitle>

        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          {/* Portada destacada */}
          <a
            href={EDITORIAL_FEATURED.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            aria-label={`Abrir ${EDITORIAL_FEATURED.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={EDITORIAL_FEATURED.cover}
              alt={EDITORIAL_FEATURED.title}
              className="h-auto w-[200px] rounded-xl shadow-lg transition-transform duration-200 group-hover:scale-[1.02] md:w-[240px]"
            />
            <span className="absolute inset-0 flex items-end justify-center rounded-xl bg-black/40 pb-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#004165]">Leer →</span>
            </span>
          </a>

          {/* Carrusel + texto + botón */}
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <EditorialCarousel items={EDITORIAL_SMALL} />

            <p className="text-foreground max-w-lg text-sm leading-relaxed md:text-base">
              Nuestro espacio editorial ha creado fanzines y revistas en los
              cuales hemos colaborado con diversos artistas mostrando cada
              faceta junto con hermosos escritos.
            </p>

            <div>
              <a
                href={EDITORIAL_FEATURED.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-fg inline-block rounded-full px-8 py-3 text-sm font-bold transition-transform hover:scale-105"
              >
                Ver todas las ediciones →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Contacto
   ───────────────────────────────────────────── */

function Contacto() {
  return (
    <section id="contacto" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Contacto</SectionTitle>

        {/* Forms embed placeholder */}
        <div className="bg-accent flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-3xl md:aspect-[16/7]">
          {/* Replace with Google Forms or contact form embed */}
          <span className="text-accent-fg text-4xl font-extrabold md:text-7xl lg:text-8xl">
            forms
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Page
   ───────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main
        className="relative bg-cover bg-top bg-no-repeat"
        style={{
          backgroundImage: "url('/images/background%20web.svg')",
          backgroundSize: '100% auto',
          backgroundPosition: 'center top -94px',
        }}
      >
        <Hero />
        <QuienesSomos />
        <Portafolio />
        <Eventos />
        <Proyectos />
        <Editorial />
        <Contacto />
      </main>
    </>
  );
}
