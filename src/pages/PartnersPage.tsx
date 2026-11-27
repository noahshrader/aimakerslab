import { Link } from 'react-router-dom'
import B2bForm from '@/components/sections/B2bForm'
import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'Partner With AI Makers Lab — For Academies, Camps, and Operators',
    description:
      'Run AI Makers Lab in your community. We partner with academies, camps, and children’s program operators: curriculum, instructor training, and Spark, our supervised AI platform.',
    path: '/partners',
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
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': 'https://aimakerslab.org/partners#service',
        name: 'AI Makers Lab partner program for local operators',
        description:
          'Partnership for academies, camps, and children’s program operators: curriculum, instructor training, and Spark, a supervised AI platform for kids.',
        provider: {
          '@type': 'Organization',
          name: 'AI Makers Lab',
          url: 'https://aimakerslab.org',
          email: 'info@aikidsclub.org',
          telephone: '+34691855591',
        },
        availableLanguage: ['en', 'es'],
        url: 'https://aimakerslab.org/partners',
      },
    ],
  },
  es: {
    title: 'Colabora con AI Makers Lab — Para academias, campamentos y operadores',
    description:
      'Lleva AI Makers Lab a tu comunidad. Colaboramos con academias, campamentos y operadores de programas infantiles: currículo, formación de instructores y Spark, nuestra plataforma de IA supervisada.',
    path: '/es/partners',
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
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': 'https://aimakerslab.org/es/partners#service',
        name: 'Programa de partners de AI Makers Lab para operadores locales',
        description:
          'Colaboración para academias, campamentos y operadores de programas infantiles: currículo, formación de instructores y Spark, una plataforma de IA supervisada para niños.',
        provider: {
          '@type': 'Organization',
          name: 'AI Makers Lab',
          url: 'https://aimakerslab.org',
          email: 'info@aikidsclub.org',
          telephone: '+34691855591',
        },
        availableLanguage: ['en', 'es'],
        url: 'https://aimakerslab.org/es/partners',
      },
    ],
  },
}

function En() {
  return (
    <main>
      <section className="mt-[var(--header-h)] bg-paper px-6 pt-12 pb-12">
        <div className="max-w-3xl mx-auto">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">
            For operators and partners
          </p>
          <h1 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-4">
            Run AI Makers Lab in your community
          </h1>
          <p className="text-lg text-ink-2 leading-relaxed">
            We partner with academies, camps, and children’s program operators who want to run AI Makers Lab locally —
            with our curriculum, our method, and Spark, our own supervised AI platform. You know your families; we bring
            everything we’ve learned teaching kids to build with AI.
          </p>
        </div>
      </section>
      <section
        id="includes"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-8 text-center">
            What a partnership includes
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Curriculum and method</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Session plans, project sequences, and the way we actually run a class — refined across every cohort and
                camp we teach ourselves.
              </p>
            </div>
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M8 5h2v2H8V5ZM6 7h2v2H6V7ZM4 9h2v2H4V9Zm-2 2h2v2H2v-2Zm2 2h2v2H4v-2Zm2 2h2v2H6v-2Zm2 2h2v2H8v-2Zm8-12h-2v2h2V5Zm2 2h-2v2h2V7Zm2 2h-2v2h2V9Zm2 2h-2v2h2v-2Zm-2 2h-2v2h2v-2Zm-2 2h-2v2h2v-2Zm-2 2h-2v2h2v-2Z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Spark, our supervised AI platform</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Class-code access for kids, instructor controls and visibility, and published, playable projects
                families can open at home.
              </p>
            </div>
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M3 2h4v4H3zM2 8h12v2H2zm7-4h11v2H9zm1 10h10v2H10z" />
                <path d="M2 9h6v7H2zm0 7h2v4H2zm4 0h2v4H6zM20 6h2v8h-2z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Instructor training</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                We train your instructor in the method: how to guide projects, when to let kids struggle, and how to run
                a Demo Day.
              </p>
            </div>
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M8 2h12v2H8zM6 4h2v16H6zm14 0h2v16h-2zM4 20h16v2H4zm-2-9h2v9H2zm2-2h2v2H4zm6-3h8v2h-8zm0 4h8v2h-8zm0-2h2v2h-2zm6 0h2v2h-2zm-6 5h8v2h-8zm0 3h4v2h-4z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Program materials</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Parent-facing content, program descriptions, and the proof — real student projects — to help you fill
                your first group.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="you-bring" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">What you bring</h2>
          <ul className="space-y-3 mb-8">
            <li className="flex gap-3 text-ink-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />A local
              audience of families, or an existing academy, camp, or program
            </li>
            <li className="flex gap-3 text-ink-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
              An instructor or educator we can train
            </li>
            <li className="flex gap-3 text-ink-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
              Local operations: space, enrollment, and communication with families
            </li>
          </ul>
          <p className="text-ink-2 leading-relaxed">
            We’re exploring partnerships and set each one up personally. If that sounds like you, tell us about your
            organization and we’ll take it from there.
          </p>
          <div id="franchise" className="scroll-mt-28 mt-10 border-t border-ink/15 pt-8">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-3">Is AI Makers Lab a franchise?</h2>
            <p className="text-ink-2 leading-relaxed">
              AI Makers Lab does not currently offer a standardized franchise package. We are selecting a small number
              of founding operator partners who want to bring the program to their community with the AI Makers Lab
              curriculum, our Spark learning platform, instructor training, program materials, and direct support.
            </p>
          </div>
          <div id="operator-locations" className="scroll-mt-28 mt-8">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-3">
              Can I bring AI Makers Lab to my city or country?
            </h2>
            <p className="text-ink-2 leading-relaxed">
              AI Makers Lab is headquartered in Alicante and is exploring a small number of operator partnerships in
              Spain and selected international markets. If you already serve families and can run a high-quality
              children’s program locally, tell us where you are and what you operate.
            </p>
          </div>
        </div>
      </section>
      <section
        id="partner-contact"
        className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  scroll-mt-28"
      >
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
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-center">
            <div id="b2b-form-intro">
              <h2 className="mb-3 font-display text-4xl font-normal text-paper md:text-5xl">
                Tell us about your organization
              </h2>
              <p className="mb-8 leading-relaxed text-paper/75">
                Where you are, who you serve, and what you run today. We usually know within one call whether it’s a
                fit.
              </p>
            </div>
            <div id="b2b-form-slot">
              <B2bForm form="partner" lang="en" />
            </div>
            <div className="mt-8 border-t border-paper/20 pt-6">
              <p className="mb-4 text-sm text-paper/60">Or reach us directly:</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="mailto:info@aikidsclub.org?subject=Partnering%20with%20AI%20Kids%20Club"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-cut px-6 py-3 font-bold text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.32)] transition-colors hover:bg-paper/10"
                >
                  Email us
                </a>
                <a
                  href="https://wa.me/34691855591"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-cut px-6 py-3 font-bold text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.32)] transition-colors hover:bg-paper/10"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 text-whatsapp"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
            <p className="mt-8 text-sm text-paper/60">
              Are you a school? See our{' '}
              <Link
                to="/schools"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                programs for schools
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

function Es() {
  return (
    <main>
      <section className="mt-[var(--header-h)] bg-paper px-6 pt-12 pb-12">
        <div className="max-w-3xl mx-auto">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">
            Para operadores y partners
          </p>
          <h1 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-4">
            Lleva AI Makers Lab a tu comunidad
          </h1>
          <p className="text-lg text-ink-2 leading-relaxed">
            Colaboramos con academias, campamentos y operadores de programas infantiles que quieren llevar AI Makers Lab
            a su zona — con nuestro currículo, nuestro método y Spark, nuestra propia plataforma de IA supervisada. Tú
            conoces a tus familias; nosotros aportamos todo lo aprendido enseñando a niños a construir con IA.
          </p>
        </div>
      </section>
      <section
        id="includes"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-8 text-center">
            Qué incluye una colaboración
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Currículo y método</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Planes de sesión, secuencias de proyectos y nuestra forma real de dar clase — refinada en cada cohorte y
                campamento que impartimos nosotros mismos.
              </p>
            </div>
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M8 5h2v2H8V5ZM6 7h2v2H6V7ZM4 9h2v2H4V9Zm-2 2h2v2H2v-2Zm2 2h2v2H4v-2Zm2 2h2v2H6v-2Zm2 2h2v2H8v-2Zm8-12h-2v2h2V5Zm2 2h-2v2h2V7Zm2 2h-2v2h2V9Zm2 2h-2v2h2v-2Zm-2 2h-2v2h2v-2Zm-2 2h-2v2h2v-2Zm-2 2h-2v2h2v-2Z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Spark, nuestra plataforma supervisada</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Acceso con código de clase para los niños, controles y visibilidad para el instructor, y proyectos
                publicados que las familias pueden abrir en casa.
              </p>
            </div>
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M3 2h4v4H3zM2 8h12v2H2zm7-4h11v2H9zm1 10h10v2H10z" />
                <path d="M2 9h6v7H2zm0 7h2v4H2zm4 0h2v4H6zM20 6h2v8h-2z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Formación del instructor</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Formamos a tu instructor en el método: cómo guiar proyectos, cuándo dejar que los niños se atasquen, y
                cómo montar un Demo Day.
              </p>
            </div>
            <div className="flex flex-col rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="mb-3 h-6 w-6 text-ink"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M8 2h12v2H8zM6 4h2v16H6zm14 0h2v16h-2zM4 20h16v2H4zm-2-9h2v9H2zm2-2h2v2H4zm6-3h8v2h-8zm0 4h8v2h-8zm0-2h2v2h-2zm6 0h2v2h-2zm-6 5h8v2h-8zm0 3h4v2h-4z" />
              </svg>
              <h3 className="mb-2 font-display text-lg font-normal text-ink">Materiales del programa</h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                Contenido para familias, descripciones del programa y la prueba — proyectos reales de alumnos — para
                ayudarte a llenar tu primer grupo.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="you-bring" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Qué aportas tú</h2>
          <ul className="space-y-3 mb-8">
            <li className="flex gap-3 text-ink-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
              Familias en tu zona, o una academia, campamento o programa ya en marcha
            </li>
            <li className="flex gap-3 text-ink-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
              Un instructor o educador al que podamos formar
            </li>
            <li className="flex gap-3 text-ink-2 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
              La operación local: espacio, inscripciones y comunicación con las familias
            </li>
          </ul>
          <p className="text-ink-2 leading-relaxed">
            Estamos explorando colaboraciones y montamos cada una personalmente. Si te suena a ti, cuéntanos cómo es tu
            organización y seguimos desde ahí.
          </p>
          <div id="franchise" className="scroll-mt-28 mt-10 border-t border-ink/15 pt-8">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-3">¿AI Makers Lab es una franquicia?</h2>
            <p className="text-ink-2 leading-relaxed">
              AI Makers Lab no ofrece actualmente un paquete de franquicia estandarizado. Estamos seleccionando un
              pequeño grupo inicial de operadores que quieran llevar el programa a su zona con el currículo de AI Makers
              Lab, nuestra plataforma de aprendizaje Spark, formación para instructores, materiales del programa y apoyo
              directo.
            </p>
          </div>
          <div id="operator-locations" className="scroll-mt-28 mt-8">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-3">
              ¿Puedo llevar AI Makers Lab a mi ciudad o país?
            </h2>
            <p className="text-ink-2 leading-relaxed">
              AI Makers Lab tiene su sede en Alicante y está explorando un pequeño número de colaboraciones con
              operadores en España y algunos mercados internacionales. Si ya trabajas con familias y puedes dirigir un
              programa infantil de calidad en tu zona, cuéntanos dónde estás y qué programas gestionas actualmente.
            </p>
          </div>
        </div>
      </section>
      <section
        id="partner-contact"
        className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  scroll-mt-28"
      >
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
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-center">
            <div id="b2b-form-intro">
              <h2 className="mb-3 font-display text-4xl font-normal text-paper md:text-5xl">
                Cuéntanos cómo es tu organización
              </h2>
              <p className="mb-8 leading-relaxed text-paper/75">
                Dónde estáis, a quién servís y qué hacéis hoy. Normalmente con una llamada sabemos si encaja.
              </p>
            </div>
            <div id="b2b-form-slot">
              <B2bForm form="partner" lang="es" />
            </div>
            <div className="mt-8 border-t border-paper/20 pt-6">
              <p className="mb-4 text-sm text-paper/60">O contacta directamente:</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="mailto:info@aikidsclub.org?subject=Colaborar%20con%20AI%20Kids%20Club"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-cut px-6 py-3 font-bold text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.32)] transition-colors hover:bg-paper/10"
                >
                  Escríbenos
                </a>
                <a
                  href="https://wa.me/34691855591"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-cut px-6 py-3 font-bold text-paper shadow-[inset_0_0_0_2px_rgba(253,246,227,0.32)] transition-colors hover:bg-paper/10"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 text-whatsapp"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
            <p className="mt-8 text-sm text-paper/60">
              ¿Eres un colegio? Mira nuestros{' '}
              <Link
                to="/es/colegios"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                programas para colegios
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function PartnersPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
