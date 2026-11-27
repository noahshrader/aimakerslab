import { Link } from 'react-router-dom'

import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'AI Hackathon Demos in Santibáñez de la Isla | AI Makers Lab',
    description:
      'Projects built with AI by 17 kids aged 7 to 16 at the AI Makers Lab hackathon in Santibáñez de la Isla, 4-5 August 2026.',
    path: '/hackathon',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['EducationalOrganization', 'LocalBusiness'],
            '@id': 'https://aimakerslab.org/#organization',
            name: 'AI Makers Lab',
            description:
              'AI education for kids ages 7 to 14: we teach them to understand and use AI responsibly, in partner schools, online, and at camps.',
            url: 'https://aimakerslab.org',
            founder: { '@type': 'Person', name: 'Brian Greene' },
            email: 'info@aikidsclub.org',
            telephone: '+34691855591',
            sameAs: [
              'https://www.youtube.com/@aikidsclubhq',
              'https://www.instagram.com/aikidsclubhq',
              'https://www.tiktok.com/@aikidsclubhq',
            ],
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Avenida Pintor Perez Gil 16',
              addressLocality: 'Alicante',
              addressCountry: 'ES',
            },
            geo: { '@type': 'GeoCoordinates', latitude: 38.385277, longitude: -0.431333 },
            areaServed: [
              { '@type': 'Country', name: 'Spain' },
              { '@type': 'Country', name: 'United States' },
              { '@type': 'Place', name: 'Europe' },
            ],
            knowsAbout: [
              'Critical Thinking',
              'Project Planning',
              'Prompt Engineering',
              'Context Engineering',
              'Problem Solving',
              'Responsible AI Use',
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'AI Makers Lab programs',
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'AI programs for schools',
                    url: 'https://aimakerslab.org/schools',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'AI camps',
                    url: 'https://aimakerslab.org/ai-summer-camp-alicante',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: { '@type': 'Service', name: 'Online AI Labs', url: 'https://aimakerslab.org/#program' },
                },
              ],
            },
          },
          {
            '@type': 'SoftwareApplication',
            '@id': 'https://aimakerslab.org/#spark',
            name: 'Spark',
            url: 'https://spark.aikidsclub.org',
            description: 'Spark, our own supervised AI platform where kids create apps, games, comics, and stories.',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web',
            publisher: { '@id': 'https://aimakerslab.org/#organization' },
            audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Kids ages 7 to 14' },
          },
        ],
      },
    ],
  },
  es: {
    title: 'Demos del Hackathon de IA en Santibáñez de la Isla | AI Makers Lab',
    description:
      'Proyectos creados con IA por 17 chicos y chicas de 7 a 16 años en el hackathon de AI Makers Lab en Santibáñez de la Isla, 4-5 de agosto de 2026.',
    path: '/es/hackathon',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['EducationalOrganization', 'LocalBusiness'],
            '@id': 'https://aimakerslab.org/#organization',
            name: 'AI Makers Lab',
            description:
              'Educación en IA para niños de 7 a 14 años: les enseñamos a entender y usar la IA de forma responsable, en colegios, online y en campamentos.',
            url: 'https://aimakerslab.org',
            founder: { '@type': 'Person', name: 'Brian Greene' },
            email: 'info@aikidsclub.org',
            telephone: '+34691855591',
            sameAs: [
              'https://www.youtube.com/@aikidsclubhq',
              'https://www.instagram.com/aikidsclubhq',
              'https://www.tiktok.com/@aikidsclubhq',
            ],
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Avenida Pintor Perez Gil 16',
              addressLocality: 'Alicante',
              addressCountry: 'ES',
            },
            geo: { '@type': 'GeoCoordinates', latitude: 38.385277, longitude: -0.431333 },
            areaServed: [
              { '@type': 'Country', name: 'Spain' },
              { '@type': 'Country', name: 'United States' },
              { '@type': 'Place', name: 'Europe' },
            ],
            knowsAbout: [
              'Critical Thinking',
              'Project Planning',
              'Prompt Engineering',
              'Context Engineering',
              'Problem Solving',
              'Responsible AI Use',
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Programas de AI Makers Lab',
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Programas de IA para colegios',
                    url: 'https://aimakerslab.org/es/colegios',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Campamentos de IA',
                    url: 'https://aimakerslab.org/es/campamento-ia-alicante',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Extraescolar de IA en colegios de Alicante',
                    url: 'https://aimakerslab.org/es/extraescolares-alicante',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Labs de IA online',
                    url: 'https://aimakerslab.org/es#program',
                  },
                },
              ],
            },
          },
          {
            '@type': 'SoftwareApplication',
            '@id': 'https://aimakerslab.org/#spark',
            name: 'Spark',
            url: 'https://spark.aikidsclub.org',
            description:
              'Spark, nuestra propia plataforma de IA supervisada donde los niños crean apps, juegos, cómics e historias.',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web',
            publisher: { '@id': 'https://aimakerslab.org/#organization' },
            audience: {
              '@type': 'EducationalAudience',
              educationalRole: 'student',
              audienceType: 'Niños de 7 a 14 años',
            },
          },
        ],
      },
    ],
  },
}

function En() {
  return (
    <main>
      <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-plum px-6 pb-32 pt-16 text-center">
        <img
          src="/design/logo-bulb-paper.png"
          alt=""
          width="170"
          height="302"
          className="mb-10 h-auto w-[72px] lg:w-[110px]"
          fetchPriority="high"
          decoding="async"
        />
        <h1 className="max-w-[18ch] font-display text-5xl font-normal leading-[1.05] text-paper md:text-6xl lg:text-event-hero">
          Hackathon Santibáñez 2026
        </h1>
        <p className="mt-10 font-display text-2xl font-normal text-highlighter md:text-3xl lg:text-event-title">
          AI Makers Lab
        </p>
        <a
          href="#projects"
          className="absolute bottom-8 flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-paper/50 transition-colors duration-150 hover:text-paper lg:text-event-meta"
        >
          <span>Projects</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="lg:h-8 lg:w-8"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </section>
      <section id="projects" className="relative overflow-hidden bg-plum-deep px-5 py-16 md:px-6 lg:py-20">
        <div className="starfield" aria-hidden="true">
          <div className="starfield-region starfield-band starfield-wide" aria-hidden="true">
            <svg
              width="1440"
              height="100%"
              shapeRendering="crispEdges"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern id="starfield-plum-1440-20260731-35" patternUnits="userSpaceOnUse" width="1440" height="420">
                  <path
                    fill="#8B6A82"
                    opacity="0.5"
                    d="M16 168h4v4h-4ZM464 72h2v2h-2ZM462 74h2v2h-2ZM464 74h2v2h-2ZM466 74h2v2h-2ZM464 76h2v2h-2ZM342 218h2v2h-2ZM146 182h2v2h-2ZM1354 256h2v2h-2ZM894 28h4v4h-4ZM1382 12h4v4h-4ZM452 100h2v2h-2ZM634 312h2v2h-2ZM630 316h2v2h-2ZM634 316h2v2h-2ZM638 316h2v2h-2ZM634 320h2v2h-2ZM12 380h4v4h-4ZM210 30h2v2h-2ZM208 32h2v2h-2ZM210 32h2v2h-2ZM212 32h2v2h-2ZM210 34h2v2h-2ZM512 172h2v2h-2ZM510 174h2v2h-2ZM512 174h2v2h-2ZM514 174h2v2h-2ZM512 176h2v2h-2ZM690 374h4v4h-4ZM72 142h4v4h-4ZM1432 390h2v2h-2ZM820 394h4v4h-4ZM330 242h4v4h-4ZM1044 64h2v2h-2ZM276 140h2v2h-2ZM312 278h4v4h-4ZM608 228h2v2h-2ZM98 106h4v4h-4ZM18 322h2v2h-2ZM16 324h2v2h-2ZM18 324h2v2h-2ZM20 324h2v2h-2ZM18 326h2v2h-2ZM1226 160h2v2h-2ZM898 374h2v2h-2ZM230 214h2v2h-2ZM228 216h2v2h-2ZM230 216h2v2h-2ZM232 216h2v2h-2ZM230 218h2v2h-2ZM10 222h2v2h-2ZM418 50h2v2h-2ZM768 128h2v2h-2ZM766 130h2v2h-2ZM768 130h2v2h-2ZM770 130h2v2h-2ZM768 132h2v2h-2ZM1066 198h2v2h-2ZM28 402h2v2h-2ZM914 264h4v4h-4ZM336 340h4v4h-4ZM510 390h4v4h-4ZM20 230h2v2h-2ZM18 232h2v2h-2ZM20 232h2v2h-2ZM22 232h2v2h-2ZM20 234h2v2h-2Z"
                  />
                  <path
                    fill="#7A5A72"
                    opacity="0.38"
                    d="M1246 68h4v4h-4ZM398 4h2v2h-2ZM398 424h2v2h-2ZM1344 328h2v2h-2ZM708 208h2v2h-2ZM352 110h2v2h-2ZM222 350h4v4h-4ZM196 136h2v2h-2ZM716 396h2v2h-2ZM1264 12h2v2h-2ZM1262 14h2v2h-2ZM1264 14h2v2h-2ZM1266 14h2v2h-2ZM1264 16h2v2h-2ZM266 316h4v4h-4ZM350 398h2v2h-2ZM1338 84h4v4h-4ZM1334 88h4v4h-4ZM1338 88h4v4h-4ZM1342 88h4v4h-4ZM1338 92h4v4h-4ZM152 338h2v2h-2ZM150 340h2v2h-2ZM152 340h2v2h-2ZM154 340h2v2h-2ZM152 342h2v2h-2ZM1248 188h4v4h-4ZM236 306h2v2h-2ZM232 310h2v2h-2ZM236 310h2v2h-2ZM240 310h2v2h-2ZM236 314h2v2h-2ZM1002 276h2v2h-2ZM324 246h4v4h-4ZM450 86h2v2h-2ZM448 88h2v2h-2ZM450 88h2v2h-2ZM452 88h2v2h-2ZM450 90h2v2h-2ZM726 360h2v2h-2ZM598 32h2v2h-2ZM1320 256h2v2h-2ZM1318 258h2v2h-2ZM1320 258h2v2h-2ZM1322 258h2v2h-2ZM1320 260h2v2h-2ZM1192 4h2v2h-2ZM1192 424h2v2h-2ZM1374 256h2v2h-2ZM1248 250h4v4h-4ZM82 98h4v4h-4ZM592 348h2v2h-2ZM284 332h2v2h-2ZM282 334h2v2h-2ZM284 334h2v2h-2ZM286 334h2v2h-2ZM284 336h2v2h-2ZM282 94h4v4h-4ZM1114 286h2v2h-2ZM1112 288h2v2h-2ZM1114 288h2v2h-2ZM1116 288h2v2h-2ZM1114 290h2v2h-2ZM854 304h2v2h-2ZM852 306h2v2h-2ZM854 306h2v2h-2ZM856 306h2v2h-2ZM854 308h2v2h-2ZM478 164h2v2h-2ZM324 266h2v2h-2ZM1252 24h4v4h-4ZM166 64h4v4h-4ZM50 402h2v2h-2Z"
                  />
                  <path
                    fill="#FFC93D"
                    opacity="0.34"
                    d="M262 394h2v2h-2ZM260 396h2v2h-2ZM262 396h2v2h-2ZM264 396h2v2h-2ZM262 398h2v2h-2ZM1218 264h2v2h-2ZM922 346h2v2h-2ZM24 356h2v2h-2ZM708 354h2v2h-2ZM968 358h4v4h-4ZM1288 66h4v4h-4ZM728 242h2v2h-2ZM994 196h2v2h-2ZM992 198h2v2h-2ZM994 198h2v2h-2ZM996 198h2v2h-2ZM994 200h2v2h-2ZM720 96h2v2h-2ZM1012 312h2v2h-2ZM1008 316h2v2h-2ZM1012 316h2v2h-2ZM1016 316h2v2h-2ZM1012 320h2v2h-2ZM1344 44h2v2h-2ZM1342 46h2v2h-2ZM1344 46h2v2h-2ZM1346 46h2v2h-2ZM1344 48h2v2h-2ZM454 218h4v4h-4ZM546 38h4v4h-4ZM782 152h2v2h-2ZM900 234h2v2h-2ZM898 236h2v2h-2ZM900 236h2v2h-2ZM902 236h2v2h-2ZM900 238h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="1440" height="100%" fill="url(#starfield-plum-1440-20260731-35)" />
            </svg>
          </div>
          <div className="starfield-region starfield-band starfield-narrow" aria-hidden="true">
            <svg
              width="380"
              height="100%"
              shapeRendering="crispEdges"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern id="starfield-plum-380-20260731-9" patternUnits="userSpaceOnUse" width="380" height="420">
                  <path
                    fill="#8B6A82"
                    opacity="0.5"
                    d="M4 168h4v4h-4ZM122 72h2v2h-2ZM120 74h2v2h-2ZM122 74h2v2h-2ZM124 74h2v2h-2ZM122 76h2v2h-2ZM90 218h2v2h-2ZM38 182h2v2h-2ZM358 256h2v2h-2ZM236 28h4v4h-4ZM364 12h4v4h-4ZM120 100h2v2h-2ZM168 312h2v2h-2ZM164 316h2v2h-2ZM168 316h2v2h-2ZM172 316h2v2h-2ZM168 320h2v2h-2Z"
                  />
                  <path
                    fill="#7A5A72"
                    opacity="0.38"
                    d="M330 68h4v4h-4ZM106 4h2v2h-2ZM106 424h2v2h-2ZM354 328h2v2h-2ZM186 208h2v2h-2ZM92 110h2v2h-2ZM58 350h4v4h-4ZM52 136h2v2h-2ZM190 396h2v2h-2ZM334 12h2v2h-2ZM332 14h2v2h-2ZM334 14h2v2h-2ZM336 14h2v2h-2ZM334 16h2v2h-2Z"
                  />
                  <path
                    fill="#FFC93D"
                    opacity="0.34"
                    d="M70 394h2v2h-2ZM68 396h2v2h-2ZM70 396h2v2h-2ZM72 396h2v2h-2ZM70 398h2v2h-2ZM322 264h2v2h-2ZM244 346h2v2h-2ZM6 356h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="380" height="100%" fill="url(#starfield-plum-380-20260731-9)" />
            </svg>
          </div>
        </div>
        <div className="relative z-10 mx-auto max-w-[1600px]">
          <h2 className="mb-10 text-center font-display text-3xl font-normal text-paper md:text-4xl lg:text-event-title">
            Projects about Santibáñez de la Isla
          </h2>
          <div className="grid grid-cols-1 gap-8 pt-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-a">RRL Chefs</span>
              <Link
                to="/projects/restaurante-rrl"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/restaurante-rrl.webp"
                    alt="Restaurante RRL"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Restaurante RRL
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-b">Los Greenes</span>
              <Link
                to="/projects/3d-dam-builder"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/3d-dam-builder.webp"
                    alt="3D Dam Builder"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    3D Dam Builder
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-c">Los Greenes</span>
              <Link
                to="/projects/3d-bike-dodger"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/3d-bike-dodger.webp"
                    alt="3D Bike Dodger"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    3D Bike Dodger
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-a">Las Biciclets</span>
              <Link
                to="/projects/gran-carrera-de-la-isla"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/gran-carrera-de-la-isla.webp"
                    alt="Gran Carrera de la Isla"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Gran Carrera de la Isla
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-b">Las Biciclets</span>
              <Link
                to="/projects/salto-de-unicornio"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/salto-de-unicornio.webp"
                    alt="Salto de Unicornio"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Salto de Unicornio
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-c">Zanzibar</span>
              <Link
                to="/projects/mi-tienda-animada"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/mi-tienda-animada.webp"
                    alt="Mi Tienda Animada"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Mi Tienda Animada
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-a">Zanzibar</span>
              <Link
                to="/projects/mi-tiendita"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/mi-tiendita.webp"
                    alt="Mi Tiendita"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Mi Tiendita
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-b">Luchadores de Santibáñez</span>
              <Link
                to="/projects/batalla-por-santibanez"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/batalla-por-santibanez.webp"
                    alt="Batalla por Santibáñez"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Batalla por Santibáñez
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-c">Laprensa.es</span>
              <Link
                to="/projects/en-bici-por-leon"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/en-bici-por-leon.webp"
                    alt="En Bici por León"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    En Bici por León
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-a">Laprensa.es</span>
              <Link
                to="/projects/viaje-a-teleno"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/viaje-a-teleno.webp"
                    alt="Viaje a la Isla"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Viaje a la Isla
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-b">Esniaga</span>
              <Link
                to="/projects/carrera-en-santibanez"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/carrera-en-santibanez.webp"
                    alt="Carrera en Santibáñez"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Carrera en Santibáñez
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Open project</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Es() {
  return (
    <main>
      <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-plum px-6 pb-32 pt-16 text-center">
        <img
          src="/design/logo-bulb-paper.png"
          alt=""
          width="170"
          height="302"
          className="mb-10 h-auto w-[72px] lg:w-[110px]"
          fetchPriority="high"
          decoding="async"
        />
        <h1 className="max-w-[18ch] font-display text-5xl font-normal leading-[1.05] text-paper md:text-6xl lg:text-event-hero">
          Hackathon Santibáñez 2026
        </h1>
        <p className="mt-10 font-display text-2xl font-normal text-highlighter md:text-3xl lg:text-event-title">
          AI Makers Lab
        </p>
        <a
          href="#projects"
          className="absolute bottom-8 flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-paper/50 transition-colors duration-150 hover:text-paper lg:text-event-meta"
        >
          <span>Proyectos</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="lg:h-8 lg:w-8"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </section>
      <section id="projects" className="relative overflow-hidden bg-plum-deep px-5 py-16 md:px-6 lg:py-20">
        <div className="starfield" aria-hidden="true">
          <div className="starfield-region starfield-band starfield-wide" aria-hidden="true">
            <svg
              width="1440"
              height="100%"
              shapeRendering="crispEdges"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern id="starfield-plum-1440-20260731-35" patternUnits="userSpaceOnUse" width="1440" height="420">
                  <path
                    fill="#8B6A82"
                    opacity="0.5"
                    d="M16 168h4v4h-4ZM464 72h2v2h-2ZM462 74h2v2h-2ZM464 74h2v2h-2ZM466 74h2v2h-2ZM464 76h2v2h-2ZM342 218h2v2h-2ZM146 182h2v2h-2ZM1354 256h2v2h-2ZM894 28h4v4h-4ZM1382 12h4v4h-4ZM452 100h2v2h-2ZM634 312h2v2h-2ZM630 316h2v2h-2ZM634 316h2v2h-2ZM638 316h2v2h-2ZM634 320h2v2h-2ZM12 380h4v4h-4ZM210 30h2v2h-2ZM208 32h2v2h-2ZM210 32h2v2h-2ZM212 32h2v2h-2ZM210 34h2v2h-2ZM512 172h2v2h-2ZM510 174h2v2h-2ZM512 174h2v2h-2ZM514 174h2v2h-2ZM512 176h2v2h-2ZM690 374h4v4h-4ZM72 142h4v4h-4ZM1432 390h2v2h-2ZM820 394h4v4h-4ZM330 242h4v4h-4ZM1044 64h2v2h-2ZM276 140h2v2h-2ZM312 278h4v4h-4ZM608 228h2v2h-2ZM98 106h4v4h-4ZM18 322h2v2h-2ZM16 324h2v2h-2ZM18 324h2v2h-2ZM20 324h2v2h-2ZM18 326h2v2h-2ZM1226 160h2v2h-2ZM898 374h2v2h-2ZM230 214h2v2h-2ZM228 216h2v2h-2ZM230 216h2v2h-2ZM232 216h2v2h-2ZM230 218h2v2h-2ZM10 222h2v2h-2ZM418 50h2v2h-2ZM768 128h2v2h-2ZM766 130h2v2h-2ZM768 130h2v2h-2ZM770 130h2v2h-2ZM768 132h2v2h-2ZM1066 198h2v2h-2ZM28 402h2v2h-2ZM914 264h4v4h-4ZM336 340h4v4h-4ZM510 390h4v4h-4ZM20 230h2v2h-2ZM18 232h2v2h-2ZM20 232h2v2h-2ZM22 232h2v2h-2ZM20 234h2v2h-2Z"
                  />
                  <path
                    fill="#7A5A72"
                    opacity="0.38"
                    d="M1246 68h4v4h-4ZM398 4h2v2h-2ZM398 424h2v2h-2ZM1344 328h2v2h-2ZM708 208h2v2h-2ZM352 110h2v2h-2ZM222 350h4v4h-4ZM196 136h2v2h-2ZM716 396h2v2h-2ZM1264 12h2v2h-2ZM1262 14h2v2h-2ZM1264 14h2v2h-2ZM1266 14h2v2h-2ZM1264 16h2v2h-2ZM266 316h4v4h-4ZM350 398h2v2h-2ZM1338 84h4v4h-4ZM1334 88h4v4h-4ZM1338 88h4v4h-4ZM1342 88h4v4h-4ZM1338 92h4v4h-4ZM152 338h2v2h-2ZM150 340h2v2h-2ZM152 340h2v2h-2ZM154 340h2v2h-2ZM152 342h2v2h-2ZM1248 188h4v4h-4ZM236 306h2v2h-2ZM232 310h2v2h-2ZM236 310h2v2h-2ZM240 310h2v2h-2ZM236 314h2v2h-2ZM1002 276h2v2h-2ZM324 246h4v4h-4ZM450 86h2v2h-2ZM448 88h2v2h-2ZM450 88h2v2h-2ZM452 88h2v2h-2ZM450 90h2v2h-2ZM726 360h2v2h-2ZM598 32h2v2h-2ZM1320 256h2v2h-2ZM1318 258h2v2h-2ZM1320 258h2v2h-2ZM1322 258h2v2h-2ZM1320 260h2v2h-2ZM1192 4h2v2h-2ZM1192 424h2v2h-2ZM1374 256h2v2h-2ZM1248 250h4v4h-4ZM82 98h4v4h-4ZM592 348h2v2h-2ZM284 332h2v2h-2ZM282 334h2v2h-2ZM284 334h2v2h-2ZM286 334h2v2h-2ZM284 336h2v2h-2ZM282 94h4v4h-4ZM1114 286h2v2h-2ZM1112 288h2v2h-2ZM1114 288h2v2h-2ZM1116 288h2v2h-2ZM1114 290h2v2h-2ZM854 304h2v2h-2ZM852 306h2v2h-2ZM854 306h2v2h-2ZM856 306h2v2h-2ZM854 308h2v2h-2ZM478 164h2v2h-2ZM324 266h2v2h-2ZM1252 24h4v4h-4ZM166 64h4v4h-4ZM50 402h2v2h-2Z"
                  />
                  <path
                    fill="#FFC93D"
                    opacity="0.34"
                    d="M262 394h2v2h-2ZM260 396h2v2h-2ZM262 396h2v2h-2ZM264 396h2v2h-2ZM262 398h2v2h-2ZM1218 264h2v2h-2ZM922 346h2v2h-2ZM24 356h2v2h-2ZM708 354h2v2h-2ZM968 358h4v4h-4ZM1288 66h4v4h-4ZM728 242h2v2h-2ZM994 196h2v2h-2ZM992 198h2v2h-2ZM994 198h2v2h-2ZM996 198h2v2h-2ZM994 200h2v2h-2ZM720 96h2v2h-2ZM1012 312h2v2h-2ZM1008 316h2v2h-2ZM1012 316h2v2h-2ZM1016 316h2v2h-2ZM1012 320h2v2h-2ZM1344 44h2v2h-2ZM1342 46h2v2h-2ZM1344 46h2v2h-2ZM1346 46h2v2h-2ZM1344 48h2v2h-2ZM454 218h4v4h-4ZM546 38h4v4h-4ZM782 152h2v2h-2ZM900 234h2v2h-2ZM898 236h2v2h-2ZM900 236h2v2h-2ZM902 236h2v2h-2ZM900 238h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="1440" height="100%" fill="url(#starfield-plum-1440-20260731-35)" />
            </svg>
          </div>
          <div className="starfield-region starfield-band starfield-narrow" aria-hidden="true">
            <svg
              width="380"
              height="100%"
              shapeRendering="crispEdges"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern id="starfield-plum-380-20260731-9" patternUnits="userSpaceOnUse" width="380" height="420">
                  <path
                    fill="#8B6A82"
                    opacity="0.5"
                    d="M4 168h4v4h-4ZM122 72h2v2h-2ZM120 74h2v2h-2ZM122 74h2v2h-2ZM124 74h2v2h-2ZM122 76h2v2h-2ZM90 218h2v2h-2ZM38 182h2v2h-2ZM358 256h2v2h-2ZM236 28h4v4h-4ZM364 12h4v4h-4ZM120 100h2v2h-2ZM168 312h2v2h-2ZM164 316h2v2h-2ZM168 316h2v2h-2ZM172 316h2v2h-2ZM168 320h2v2h-2Z"
                  />
                  <path
                    fill="#7A5A72"
                    opacity="0.38"
                    d="M330 68h4v4h-4ZM106 4h2v2h-2ZM106 424h2v2h-2ZM354 328h2v2h-2ZM186 208h2v2h-2ZM92 110h2v2h-2ZM58 350h4v4h-4ZM52 136h2v2h-2ZM190 396h2v2h-2ZM334 12h2v2h-2ZM332 14h2v2h-2ZM334 14h2v2h-2ZM336 14h2v2h-2ZM334 16h2v2h-2Z"
                  />
                  <path
                    fill="#FFC93D"
                    opacity="0.34"
                    d="M70 394h2v2h-2ZM68 396h2v2h-2ZM70 396h2v2h-2ZM72 396h2v2h-2ZM70 398h2v2h-2ZM322 264h2v2h-2ZM244 346h2v2h-2ZM6 356h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="380" height="100%" fill="url(#starfield-plum-380-20260731-9)" />
            </svg>
          </div>
        </div>
        <div className="relative z-10 mx-auto max-w-[1600px]">
          <h2 className="mb-10 text-center font-display text-3xl font-normal text-paper md:text-4xl lg:text-event-title">
            Proyectos sobre Santibáñez de la Isla
          </h2>
          <div className="grid grid-cols-1 gap-8 pt-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-a">RRL Chefs</span>
              <Link
                to="/es/proyectos/restaurante-rrl"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/restaurante-rrl.webp"
                    alt="Restaurante RRL"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Restaurante RRL
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-b">Los Greenes</span>
              <Link
                to="/es/proyectos/3d-dam-builder"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/3d-dam-builder.webp"
                    alt="3D Dam Builder"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    3D Dam Builder
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-c">Los Greenes</span>
              <Link
                to="/es/proyectos/3d-bike-dodger"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/3d-bike-dodger.webp"
                    alt="3D Bike Dodger"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    3D Bike Dodger
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-a">Las Biciclets</span>
              <Link
                to="/es/proyectos/gran-carrera-de-la-isla"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/gran-carrera-de-la-isla.webp"
                    alt="Gran Carrera de la Isla"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Gran Carrera de la Isla
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-b">Las Biciclets</span>
              <Link
                to="/es/proyectos/salto-de-unicornio"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/salto-de-unicornio.webp"
                    alt="Salto de Unicornio"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Salto de Unicornio
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-c">Zanzibar</span>
              <Link
                to="/es/proyectos/mi-tienda-animada"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/mi-tienda-animada.webp"
                    alt="Mi Tienda Animada"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Mi Tienda Animada
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-a">Zanzibar</span>
              <Link
                to="/es/proyectos/mi-tiendita"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/mi-tiendita.webp"
                    alt="Mi Tiendita"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Mi Tiendita
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-b">Luchadores de Santibáñez</span>
              <Link
                to="/es/proyectos/batalla-por-santibanez"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/batalla-por-santibanez.webp"
                    alt="Batalla por Santibáñez"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Batalla por Santibáñez
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-c">Laprensa.es</span>
              <Link
                to="/es/proyectos/en-bici-por-leon"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/en-bici-por-leon.webp"
                    alt="En Bici por León"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    En Bici por León
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-b">
              <span className="tape tape-a">Laprensa.es</span>
              <Link
                to="/es/proyectos/viaje-a-teleno"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/viaje-a-teleno.webp"
                    alt="Viaje a la Isla"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Viaje a la Isla
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <span className="tape tape-b">Esniaga</span>
              <Link
                to="/es/proyectos/carrera-en-santibanez"
                className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-highlighter focus-visible:ring-offset-2 focus-visible:ring-offset-plum-deep"
              >
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/hackathon-santibanez/carrera-en-santibanez.webp"
                    alt="Carrera en Santibáñez"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-3 px-4 pb-4 pt-3.5">
                  <span className="block min-w-0 flex-1 font-display text-xl font-normal leading-tight lg:text-event-body">
                    Carrera en Santibáñez
                  </span>
                  <span
                    className="flex-none text-paper/50 transition-colors duration-150 group-hover:text-highlighter"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-5 w-5 lg:h-7 lg:w-7"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                      <path d="M21 3h-8v2h8V3Z" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Abrir proyecto</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function HackathonPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
