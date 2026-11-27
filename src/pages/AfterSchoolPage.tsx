import { Link } from 'react-router-dom'

import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'After-School Activities for Kids in Alicante: 2026–27 Guide',
    description:
      'A practical shortlist of after-school activities for kids in Alicante: sport, sailing, climbing, breakdance, music, technology, and languages. Checked July 2026.',
    path: '/after-school-activities-alicante',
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
        '@type': 'ItemList',
        '@id': 'https://aimakerslab.org/after-school-activities-alicante#guide',
        name: 'After-school activities for kids in Alicante: 2026–27 guide',
        description:
          'A practical shortlist of sport, sailing, climbing, dance, music, technology, and language programs for children in Alicante.',
        dateModified: '2026-07-16',
        numberOfItems: 13,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Alicante Municipal Sports Schools',
            url: 'https://www.alicante.es/es/contenidos/escuelas-deportivas',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Arena Alicante children’s schools',
            url: 'https://arenaalicante.com/escuelas-deportivas-infantiles-2/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Real Club de Regatas sailing school',
            url: 'https://rcra.es/escuelas/vela/',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Indoorwall Alicante',
            url: 'https://www.indoorwall.com/en/indoorwall-climbing-gyms/indoorwall-alicante/',
          },
          { '@type': 'ListItem', position: 5, name: 'Robotikids', url: 'https://www.robotikids.es/extraescolares/' },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Crea Tu Mundo',
            url: 'https://creatumundo.es/crea-tu-mundo-academia-tecnologica-alicante/',
          },
          { '@type': 'ListItem', position: 7, name: 'AI Makers Lab', url: 'https://aimakerslab.org/' },
          {
            '@type': 'ListItem',
            position: 8,
            name: 'Groovers Dance Studio',
            url: 'https://www.instagram.com/grooversdancestudio/',
          },
          { '@type': 'ListItem', position: 9, name: 'In Situ Dance School', url: 'https://www.insitudance.com/' },
          {
            '@type': 'ListItem',
            position: 10,
            name: 'Art Corpore',
            url: 'https://estudioartcorpore.com/clases-de-teatro/danza-teatro-infantil/',
          },
          {
            '@type': 'ListItem',
            position: 11,
            name: 'La Semilla Mágica',
            url: 'https://www.semillamagica-escuelademusica.com/',
          },
          {
            '@type': 'ListItem',
            position: 12,
            name: 'Kids&Us Alicante Playa',
            url: 'https://www.kidsandus.es/es/academias-ingles/alicante-playa',
          },
          {
            '@type': 'ListItem',
            position: 13,
            name: 'Proyecto Idiomas — French for young people',
            url: 'https://proyectoidiomas.com/curso-frances-jovenes-alicante-centro/',
          },
        ],
      },
    ],
  },
  es: {
    title: 'Extraescolar de IA y tecnología para niños en Alicante | AI Makers Lab',
    description:
      'Extraescolar de inteligencia artificial para niños de 7 a 14 años en colegios de Alicante. Grupos pequeños; construyen apps, juegos e historias reales y los presentan en Demo Day.',
    path: '/es/extraescolares-alicante',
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
        '@graph': [
          {
            '@type': 'Course',
            '@id': 'https://aimakerslab.org/es/extraescolares-alicante#course',
            name: 'Extraescolar de IA para Niños — Alicante',
            description:
              'Extraescolar de inteligencia artificial para niños de 7 a 14 años en colegios colaboradores de Alicante. Los niños construyen apps, juegos, cómics e historias reales con herramientas de IA supervisadas y las presentan en Demo Day.',
            provider: { '@type': 'Organization', name: 'AI Makers Lab', sameAs: 'https://aimakerslab.org' },
            inLanguage: 'es',
            coursePrerequisites: 'No se necesita experiencia previa en programación o IA',
            audience: {
              '@type': 'EducationalAudience',
              educationalRole: 'student',
              audienceType: 'Niños de 7 a 14 años',
            },
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: 'Onsite',
              location: {
                '@type': 'Place',
                name: 'Colegios colaboradores en Alicante',
                address: { '@type': 'PostalAddress', addressLocality: 'Alicante', addressCountry: 'ES' },
              },
              instructor: { '@type': 'Person', name: 'Brian Greene' },
            },
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/es/extraescolares-alicante#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: '¿Para qué edades es la extraescolar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'De 7 a 14 años, de 2º de Primaria a 2º de ESO. Organizamos los grupos por curso (2º–3º, 4º–6º y 1º–2º de ESO) para que el reto y el apoyo se adapten a la edad.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Necesitan experiencia previa con IA o programación?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No se necesita experiencia en programación, robótica o IA: solo curiosidad y ganas de experimentar. Empezamos desde lo básico, y niños principiantes han presentado proyectos terminados en Demo Day.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuál es el horario?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Cada colegio fija su horario dentro del curso escolar. Pregunta en tu colegio, o escríbenos y te contamos dónde se imparte.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuánto cuesta?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Cada colegio colaborador fija el precio de su programa. Los niños se quedan con todo lo que construyen.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Dónde se dan las clases?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En colegios colaboradores. Ahora mismo funciona en El Valle y en King’s College, y organizamos campamentos en Alicante.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué idioma se enseña?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Cada colegio elige: en inglés con apoyo en español, o íntegramente en español. El instructor es bilingüe.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué va a construir mi hijo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Proyectos reales que funcionan y se pueden compartir: apps, juegos, cómics, historias. Los niños trabajan en un nuevo proyecto cada mes, con acompañamiento y un grupo pequeño.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Es la IA segura para niños?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí, con supervisión y formación. Los niños usan Spark, nuestra propia plataforma supervisada de IA, además de acceso guiado a herramientas como Claude cuando encajan con el proyecto. Enseñamos uso responsable: cuándo usar la IA, cuándo no, y cómo verificar lo que produce.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué se diferencia de una extraescolar de robótica o programación?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Las extraescolares de robótica enseñan a montar kits. Las de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas con IA: la habilidad base que se aplica a todo, incluida la robótica.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué necesita traer mi hijo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Depende del colegio: los dispositivos se acuerdan con cada centro. Antes de la primera sesión te decimos qué necesita tu hijo.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Hay opción de verano?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí. Nuestros próximos campamentos son en Semana Santa y verano de 2027 en Alicante; anunciaremos las fechas pronto.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Puede AI Makers Lab impartirse en el colegio de mi hijo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí. Organizamos clubes extraescolares semanales, talleres y jornadas de IA con colegios. Si AI Makers Lab todavía no está en tu centro, comparte nuestra página para colegios con la dirección o el AMPA, o escríbenos a info@aikidsclub.org y os ayudaremos a iniciar la conversación.',
                },
              },
            ],
          },
        ],
      },
    ],
  },
}

function En() {
  return (
    <main>
      <section className="mt-[var(--header-h)] border-b border-ink/15 bg-linen px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ember-deep">
              Alicante parent guide · 2026–27
            </p>
            <h1 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-6">
              After-school activities for kids in Alicante
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">
              A practical shortlist of sport, sailing, climbing, breakdance, music, technology, and language programs.
              Start with what your child wants to keep doing, then check the location and weekly rhythm.
            </p>
          </div>
          <div className="mt-10 grid gap-8 border-t border-ink/15 pt-8 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <p className="font-display text-lg font-normal text-ink">Last checked 14 July 2026</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                Schedules and places change quickly around September. We link to the provider’s current page wherever
                possible; always confirm the final timetable and price directly.
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-normal text-ink">Jump to an interest</p>
              <nav aria-label="Guide sections" className="mt-3 flex flex-wrap gap-2">
                <a
                  href="#sport-outdoors"
                  className="inline-flex min-h-11 items-center gap-2 rounded-cut bg-white px-4 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_2px_#16110E] transition-colors hover:bg-butter"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4 text-ember-deep"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z" />
                  </svg>
                  Sport and the outdoors
                </a>
                <a
                  href="#technology"
                  className="inline-flex min-h-11 items-center gap-2 rounded-cut bg-white px-4 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_2px_#16110E] transition-colors hover:bg-butter"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4 text-ember-deep"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M6 1h12v2H6zm0 8h12v2H6zM4 3h2v6H4zm14 0h2v6h-2zM4 13h16v2H4zm0 8h16v2H4zm-2-6h2v6H2zm18 0h2v6h-2zM6 17h2v2H6zm4 0h8v2h-8zm-2-6h2v2H8zm6 0h2v2h-2z" />
                  </svg>
                  Technology and making
                </a>
                <a
                  href="#dance-arts"
                  className="inline-flex min-h-11 items-center gap-2 rounded-cut bg-white px-4 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_2px_#16110E] transition-colors hover:bg-butter"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4 text-ember-deep"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M4 12h4v2H4zm-2 2h2v4H2zm2 4h4v2H4zM8 6h2v12H8zm10 0h2v12h-2zm-6 8h2v4h-2zm2-2h4v2h-4zm0 6h4v2h-4zM10 4h8v2h-8z" />
                  </svg>
                  Dance, theater, and music
                </a>
                <a
                  href="#languages"
                  className="inline-flex min-h-11 items-center gap-2 rounded-cut bg-white px-4 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_2px_#16110E] transition-colors hover:bg-butter"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4 text-ember-deep"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M7 2h4v2H7zM2 5h14v2H2zm9 2h2v2h-2zM9 9h2v2H9zm-2 2h2v2H7zM5 9h2v2H5zm4 4h2v2H9zm-4 0h2v2H5zm8 2h2v7h-2zm2-2h5v2h-5zm5 2h2v7h-2zm-5 2h5v2h-5z" />
                  </svg>
                  Languages
                </a>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <section className="relative  py-16 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <h2 className="font-display font-normal text-2xl md:text-3xl ">How this list works</h2>
            <div className="space-y-4 text-ink-2 leading-relaxed">
              <p>
                This is a curated starting point, not a directory of every provider in Alicante. We prioritized programs
                with a current public presence, a clear child offer, and enough information for a parent to take the
                next step.
              </p>
              <p>
                AI Makers Lab publishes the guide and is included transparently. No provider paid to appear, and there
                are no affiliate links. Some activities accept direct family enrollment; others operate mainly through
                schools or release places seasonally.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="sport-outdoors"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="mb-9 grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
            <div className="flex h-11 w-11 items-center justify-center rounded-organic-sm bg-butter text-ink shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="h-4 w-4"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-2">Sport and the outdoors</h2>
              <p className="max-w-2xl text-ink-2 leading-relaxed">
                From low-cost municipal clubs to year-round swimming, climbing, martial arts, dance, and sailing.
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Alicante Municipal Sports Schools</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  The broadest value option in the city, covering athletics, basketball, fencing, gymnastics, hockey,
                  judo, rugby, tennis, volleyball, watersports, and more through local clubs.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Generally 6–17</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Municipal venues across Alicante</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Usually two hours per week · October to May</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Price / enrollment</dt>
                    <dd className="mt-1 text-ink-2">2025–26 reference: €70/course; check 2026–27</dd>
                  </div>
                </dl>
                <a
                  href="https://www.alicante.es/es/contenidos/escuelas-deportivas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Arena Alicante children’s schools</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  A large Playa de San Juan program with swimming, modern dance, ballet, musical theater, judo,
                  football, tennis, and other age-banded activities. Detailed 2026–27 times and prices are already
                  published.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">From age 3; varies by activity</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Playa de San Juan</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Weekly school-year classes</dd>
                  </div>
                </dl>
                <a
                  href="https://arenaalicante.com/escuelas-deportivas-infantiles-2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Real Club de Regatas sailing school</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  Learn to sail from the Port of Alicante. The Grumetes school takes the youngest sailors, with wider
                  sailing and watersports courses beyond it; the published Grumetes program begins September 15.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Grumetes: 7–12</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Port of Alicante</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">School-year sailing courses</dd>
                  </div>
                </dl>
                <a
                  href="https://rcra.es/escuelas/vela/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Indoorwall Alicante</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  Indoor climbing with a dedicated kids zone and a climbing school for children. Also runs school-group
                  activities and birthdays; confirm current class days with the gym.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Kids zone from around age 4 · confirm class groups</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Avda. Mare Nostrum 8, Alicante</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Climbing school and open climbing sessions</dd>
                  </div>
                </dl>
                <a
                  href="https://www.indoorwall.com/en/indoorwall-climbing-gyms/indoorwall-alicante/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="technology"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="mb-9 grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
            <div className="flex h-11 w-11 items-center justify-center rounded-organic-sm bg-butter text-ink shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="h-4 w-4"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6 1h12v2H6zm0 8h12v2H6zM4 3h2v6H4zm14 0h2v6h-2zM4 13h16v2H4zm0 8h16v2H4zm-2-6h2v6H2zm18 0h2v6h-2zM6 17h2v2H6zm4 0h8v2h-8zm-2-6h2v2H8zm6 0h2v2h-2z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-2">Technology and making</h2>
              <p className="max-w-2xl text-ink-2 leading-relaxed">
                For children who want to build, invent, program, or understand how technology works.
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Robotikids</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  The established robotics name in Alicante: school extracurriculars, workshops, camps, and age-banded
                  groups. If your child specifically wants to build and wire physical robots, start here.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Multiple age bands</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Alicante city and participating schools</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">School-based and center-based options</dd>
                  </div>
                </dl>
                <a
                  href="https://www.robotikids.es/extraescolares/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Crea Tu Mundo</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  Programming, technology activities, and maker-style projects for kids at a neighborhood academy in San
                  Blas, running through the school year.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Children · confirm the current group bands</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">San Blas · Calle Escritor Enrique Cerdán Tato 7</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Academy classes and workshops</dd>
                  </div>
                </dl>
                <a
                  href="https://creatumundo.es/crea-tu-mundo-academia-tecnologica-alicante/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 md:col-span-2">
              <div className="grid w-full gap-6 md:grid-cols-[0.85fr_1.15fr]">
                <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                  <img
                    src="/blog/demo-day-presenting-escape.jpg"
                    alt="A student presenting her game to families at AI Makers Lab Demo Day"
                    className="object-cover h-full w-full"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ember-deep">
                    From the team behind this guide
                  </p>
                  <h3 className="font-display text-xl font-normal text-ink">AI Makers Lab</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                    Children build working apps, games, comics, and stories with supervised AI, then present their work
                    at Demo Day. Partner schools run it in English with Spanish support or fully in Spanish.
                  </p>
                  <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-bold text-ink">Ages</dt>
                      <dd className="mt-1 text-ink-2">7 to 14</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-ink">Area</dt>
                      <dd className="mt-1 text-ink-2">Partner schools; camps in Alicante</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-ink">Format</dt>
                      <dd className="mt-1 text-ink-2">In school, camps, and online (coming soon)</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-ink">Price / enrollment</dt>
                      <dd className="mt-1 text-ink-2">Set by each school</dd>
                    </div>
                  </dl>
                  <Link
                    to="/"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                  >
                    See the full program<span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="dance-arts"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="mb-9 grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
            <div className="flex h-11 w-11 items-center justify-center rounded-organic-sm bg-butter text-ink shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="h-4 w-4"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 12h4v2H4zm-2 2h2v4H2zm2 4h4v2H4zM8 6h2v12H8zm10 0h2v12h-2zm-6 8h2v4h-2zm2-2h4v2h-4zm0 6h4v2h-4zM10 4h8v2h-8z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-2">Dance, theater, and music</h2>
              <p className="max-w-2xl text-ink-2 leading-relaxed">
                Strong local options for movement, performance, confidence, and creative practice.
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Groovers Dance Studio</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  A welcoming Playa de San Juan studio with breakdance and urban dance for children. This is the
                  breakdance option we would look at first; contact the studio for the current child age groups and
                  timetable.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Children and teens · confirm current groups</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Playa de San Juan · Calle Tridente 35</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Regular after-school classes</dd>
                  </div>
                </dl>
                <a
                  href="https://www.instagram.com/grooversdancestudio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">In Situ Dance School</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  Breakdance, hip-hop, K-pop, popping, locking: the full urban range, for children through adults. The
                  2026–27 course starts September 3.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">Children, teens, and adults</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">PAU 2 / San Blas · Calle Ciudad de Toyooka 1</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Regular classes · Monday to Sunday</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Price / enrollment</dt>
                    <dd className="mt-1 text-ink-2">2026–27 enrollment opens in July</dd>
                  </div>
                </dl>
                <a
                  href="https://www.insitudance.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Art Corpore</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  Dance-theater for the youngest: movement, dramatic play, improvisation, and creative expression, in a
                  program designed for ages four to six.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">4–6 for the dance-theater group</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Central Alicante · near Luceros</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Regular performing-arts classes</dd>
                  </div>
                </dl>
                <a
                  href="https://estudioartcorpore.com/clases-de-teatro/danza-teatro-infantil/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">La Semilla Mágica</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  Music taught through play: early musical development from infancy, transition-to-instrument groups,
                  and guitar, violin, and viola for young musicians.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">From 6 months; instruments from around age 3</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Alicante</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Group and individual music classes</dd>
                  </div>
                </dl>
                <a
                  href="https://www.semillamagica-escuelademusica.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="languages"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="mb-9 grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
            <div className="flex h-11 w-11 items-center justify-center rounded-organic-sm bg-butter text-ink shadow-stroke">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="h-4 w-4"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M7 2h4v2H7zM2 5h14v2H2zm9 2h2v2h-2zM9 9h2v2H9zm-2 2h2v2H7zM5 9h2v2H5zm4 4h2v2H9zm-4 0h2v2H5zm8 2h2v7h-2zm2-2h5v2h-5zm5 2h2v7h-2zm-5 2h5v2h-5z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-2">Languages</h2>
              <p className="max-w-2xl text-ink-2 leading-relaxed">
                For families who want regular language exposure outside school.
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">Kids&Us Alicante Playa</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  English classes organized by developmental stage, from early childhood through the teenage years. The
                  Alicante Playa center also runs seasonal English-language activity programs.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">1–18</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Playa de San Juan · Calle Jaime Santana 3</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Weekly courses by age group</dd>
                  </div>
                </dl>
                <a
                  href="https://www.kidsandus.es/es/academias-ingles/alicante-playa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="flex rounded-organic-lg bg-white p-6 shadow-stroke md:p-7 ">
              <div className="flex w-full flex-col">
                <h3 className="font-display text-xl font-normal text-ink">
                  Proyecto Idiomas — French for young people
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">
                  French rather than more English: seven CEFR-aligned levels for young learners in the city center,
                  following the school calendar. Students can join at any point in the year with a level test.
                </p>
                <dl className="mt-6 grid gap-3 border-t border-ink/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-ink">Ages</dt>
                    <dd className="mt-1 text-ink-2">12–16</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Area</dt>
                    <dd className="mt-1 text-ink-2">Central Alicante · Calle José Gutiérrez Petén 28</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Format</dt>
                    <dd className="mt-1 text-ink-2">Weekly classes · September to June</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Price / enrollment</dt>
                    <dd className="mt-1 text-ink-2">€75/month</dd>
                  </div>
                </dl>
                <a
                  href="https://proyectoidiomas.com/curso-frances-jovenes-alicante-centro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                >
                  Check current details
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    className="h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
                    <path d="M21 3h-8v2h8V3Z" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="ai-kids-club"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum-deep text-paper  scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-flame">Our program</p>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-4 !text-paper">
                For kids who want to make something real
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-paper/80">
                At AI Makers Lab, builders use supervised AI to create working apps, games, comics, and stories. The
                weekly Alicante group runs in English with Spanish support, and partner schools can run the program
                fully in Spanish.
              </p>
              <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-highlighter text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#A87F10] hover:bg-highlighter-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] "
                >
                  Sign up
                </a>
                <Link
                  to="/projects"
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-paper underline decoration-paper/40 decoration-2 underline-offset-4 transition-colors hover:decoration-paper"
                >
                  See what kids built<span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-organic-lg shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
              <img
                src="/mini-camp/optimized/palace-background-card.webp"
                alt="Pixel Palace, a playable arcade built by an AI Makers Lab student"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum via-plum/85 to-transparent px-5 pb-5 pt-14 text-paper">
                <p className="font-display text-lg font-normal">Pixel Palace</p>
                <p className="mt-1 text-sm text-paper/80">A six-game arcade built by a 6th grader</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="flex gap-4 rounded-organic-lg bg-white p-6 shadow-stroke md:p-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              shapeRendering="crispEdges"
              className="mt-0.5 h-4 w-4 shrink-0 text-ink"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-9 5h2V7h-2zm0 8h2v-6h-2z" />
            </svg>
            <div>
              <h3 className="font-display font-normal text-xl mb-2">Know a program we should check?</h3>
              <p className="leading-relaxed text-ink-2">
                Send the provider name, public link, and Alicante location to{' '}
                <a
                  className="font-bold text-ember-deep underline underline-offset-4 transition-colors hover:text-ember-hover"
                  href="mailto:info@aikidsclub.org"
                >
                  info@aikidsclub.org
                </a>
                . We will verify it before adding it to the guide.
              </p>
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
      <section
        id="programme"
        className="relative mt-[var(--header-h)] flex min-h-[calc(100svh-var(--header-h))] scroll-mt-28 items-center overflow-hidden"
      >
        <img
          src="/ai-kids-club/IMG_7294-hero.webp"
          alt="Niños construyendo con IA en AI Makers Lab"
          className="object-cover h-full w-full"
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectPosition: '50% 40%' }}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep/85 via-plum-deep/70 to-plum-deep/50" />
        <div className="relative z-10 w-full px-4 py-8 md:px-6 md:py-12">
          <div className="max-w-6xl mx-auto">
            <div className="w-full rounded-organic-lg bg-plum-deep/80 px-5 py-6 shadow-[inset_0_0_0_2px_rgba(253,246,227,0.28)] backdrop-blur-sm md:max-w-xl md:px-8 md:py-8">
              <h1 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight text-paper">
                Extraescolar de IA
                <br className="hidden md:block" /> para niños en Alicante
              </h1>
              <p className="mb-2 text-lg md:text-xl font-bold leading-snug text-paper">
                El programa del curso escolar. Proyectos reales.
              </p>
              <p className="mb-5 md:mb-6 max-w-lg text-sm md:text-base leading-relaxed text-paper/75">
                Una extraescolar de IA en colegios colaboradores, durante el curso escolar. Los niños aprenden a pensar
                y construir con IA: apps, juegos, cómics e historias de verdad. Presentan su trabajo en Demo Day.
              </p>
              <div className="mb-4 grid grid-cols-2 gap-3 md:mb-6 md:gap-5">
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-butter">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-4 w-4"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Edades</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">De 7 a 14 años</div>
                </div>
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-butter">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shapeRendering="crispEdges"
                      className="h-4 w-4"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M5 4h14v2H5zm0 16h14v2H5zM3 10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Dónde</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">En colegios colaboradores</div>
                </div>
              </div>
              <div className="mb-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-start">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-highlighter text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#A87F10] hover:bg-highlighter-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] "
                >
                  Apúntate
                </a>
                <a
                  href="https://wa.me/34691855591"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut text-paper shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_5px_0_rgba(253,246,227,0.32)] hover:bg-paper/10 hover:shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_2px_0_rgba(253,246,227,0.32)] active:shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_2px_0_rgba(253,246,227,0.32)] hover:translate-y-[3px] active:translate-y-[3px] "
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5 text-whatsapp"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <p className="mb-1 text-sm font-medium text-paper/70">Grupos pequeños</p>
              <div className="@container mt-5">
                <div className="border-t border-paper/15 pt-4">
                  <div className="flex w-fit items-center gap-2 @[380px]:gap-3">
                    <span className="shrink-0 whitespace-nowrap pb-[0.72px] font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-paper/45">
                      Aparecemos en
                    </span>
                    <a
                      href="https://www.elespanol.com/alicante/economia/innovacion/20260315/neoyorquino-brian-greene-lanza-alicante-pionero-curso-ia-ninos-basado-pensamiento-critico/1003744167940_0.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center"
                    >
                      <img
                        src="/logos/el-espanol-centered.svg"
                        alt="El Español"
                        width="140"
                        height="31"
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-[76px] transition-opacity @[290px]:w-[96px] @[380px]:w-[140px] opacity-80 brightness-0 invert group-hover:opacity-100"
                      />
                    </a>
                    <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-paper/40" aria-hidden="true" />
                    <a
                      href="https://www.lanuevacronica.com/actualidad/inteligencia-artificial-aprende-ser-pueblo-en-santibanez-isla_201665_102.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center"
                    >
                      <img
                        src="/logos/la-nueva-cronica.svg"
                        alt="La Nueva Crónica"
                        width="147"
                        height="17"
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-[80px] transition-opacity @[290px]:w-[101px] @[380px]:w-[147px] opacity-[0.76] brightness-0 invert group-hover:opacity-100"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="why"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="rounded-organic-lg bg-white px-6 py-7 shadow-stroke md:px-8 md:py-8">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">
              Una extraescolar donde los niños crean, no consumen
            </h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              Los niños construyen proyectos reales (apps, juegos, cómics, cuentos) y aprenden lo que hay detrás:
              pensamiento crítico, planificación, prompting, resolución de problemas. Aprenden cuándo usar la IA y
              cuándo no. Sin atajos en los deberes. Sin delegar su pensamiento. Las extraescolares de robótica enseñan a
              montar kits; las de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas: la habilidad
              que está debajo de las dos.
            </p>
          </div>
        </div>
      </section>
      <section id="projects" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">
            Lo que construyen en AI Makers Lab
          </h2>
          <p className="text-ink-3 mb-8 text-center">Proyectos reales de nuestros alumnos. Sin experiencia previa.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/es/proyectos/pixel-palace"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/palace-background-card.webp"
                alt="Pixel Palace — una sala de juegos retro con seis juegos, creada por un alumno de 6º de Primaria"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="font-display text-xl font-normal mb-1">Pixel Palace</h3>
                <p className="text-paper/90 text-sm mb-1">Una sala de juegos retro con 6 juegos</p>
                <p className="text-paper/70 text-xs">Alumno de 6º de Primaria</p>
              </div>
            </Link>
            <Link
              to="/es/proyectos/shadowlight"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/shadowlight-cover-card.webp"
                alt="ShadowLight — un cómic de superhéroes completo, creado por un alumno de 2º de Primaria"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="font-display text-xl font-normal mb-1">ShadowLight</h3>
                <p className="text-paper/90 text-sm mb-1">Un cómic de superhéroes completo</p>
                <p className="text-paper/70 text-xs">Alumno de 2º de Primaria</p>
              </div>
            </Link>
            <Link
              to="/es/proyectos/halloween"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/halloween-cover-card.webp"
                alt="Halloween House — una novela de misterio de siete capítulos, creada por alumnos de 4º y 5º de Primaria"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="font-display text-xl font-normal mb-1">Halloween House</h3>
                <p className="text-paper/90 text-sm mb-1">Una novela de misterio de 7 capítulos</p>
                <p className="text-paper/70 text-xs">Alumnos de 4º y 5º de Primaria</p>
              </div>
            </Link>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/es/proyectos"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-4 py-2.5 text-sm rounded-cut bg-white text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_rgba(22,17,14,0.22)] hover:bg-butter hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] "
            >
              Ver todos los proyectos
            </Link>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="text-center">
            <h2 className="font-display font-normal text-2xl md:text-3xl ">Lo que dicen las familias</h2>
            <div className="mb-8 mt-4 flex justify-center">
              <a
                href="https://share.google/uSRXvSPL35NkjnkPv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-max items-center gap-2.5 rounded-[16px_11px_18px_13px/11px_18px_13px_17px] bg-white px-5 py-3 shadow-stroke transition-colors duration-150 hover:bg-butter focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]"
              >
                <span className="flex gap-0.5" aria-hidden="true">
                  <svg
                    className="h-[22px] w-[22px]"
                    style={{ transform: 'rotate(-2deg)' }}
                    viewBox="0 0 24 24"
                    fill="#FFC93D"
                    stroke="#16110E"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12.1 2.4 14.4 8.5 20.9 8.9 15.9 13.1 17.5 19.4 12.0 16.0 6.4 19.2 8.2 13.0 3.2 8.7 9.7 8.5 Z" />
                  </svg>
                  <svg
                    className="h-[22px] w-[22px]"
                    style={{ transform: 'rotate(1.5deg)' }}
                    viewBox="0 0 24 24"
                    fill="#FFC93D"
                    stroke="#16110E"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M11.9 2.2 14.2 8.7 20.8 8.8 15.7 13.0 17.4 19.3 12.1 15.8 6.6 19.4 8.0 12.9 3.0 8.6 9.6 8.4 Z" />
                  </svg>
                  <svg
                    className="h-[22px] w-[22px]"
                    style={{ transform: 'rotate(-0.5deg)' }}
                    viewBox="0 0 24 24"
                    fill="#FFC93D"
                    stroke="#16110E"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12.2 2.5 14.5 8.4 20.9 9.0 16.0 13.3 17.6 19.2 12.0 16.1 6.5 19.3 8.1 13.1 3.1 8.5 9.8 8.6 Z" />
                  </svg>
                  <svg
                    className="h-[22px] w-[22px]"
                    style={{ transform: 'rotate(2deg)' }}
                    viewBox="0 0 24 24"
                    fill="#FFC93D"
                    stroke="#16110E"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12.0 2.3 14.3 8.6 20.7 8.7 15.8 13.2 17.3 19.4 11.9 15.9 6.3 19.1 8.3 12.8 3.2 8.8 9.7 8.3 Z" />
                  </svg>
                  <svg
                    className="h-[22px] w-[22px]"
                    style={{ transform: 'rotate(-1.5deg)' }}
                    viewBox="0 0 24 24"
                    fill="#FFC93D"
                    stroke="#16110E"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12.1 2.6 14.4 8.5 21.0 8.9 15.9 12.9 17.5 19.1 12.1 16.0 6.5 19.4 8.0 13.2 3.1 8.6 9.6 8.5 Z" />
                  </svg>
                </span>
                <span className="text-lg font-bold text-ink">5,0 en Google</span>
              </a>
            </div>
          </header>
          <div className="scrollbar-hide -mx-5 flex snap-x scroll-p-5 items-start gap-5 overflow-x-auto px-5 pb-5 pt-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-2 md:py-3">
            <blockquote
              style={{ borderRadius: '26px 34px 22px 40px / 34px 24px 38px 26px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink  rotate-[-0.5deg] md:rotate-[-1.1deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>La paciencia y el cariño que ponen Brian y Ariana con los niños
                convierten en <strong className="text-ink">casi mágico</strong> un proceso que para los adultos sería
                frío.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Hector</span>
                <span className="mt-1 block text-xs text-ink-3">Padre de un alumno de 3º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '38px 22px 36px 24px / 24px 40px 22px 34px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink  rotate-[0.4deg] md:rotate-[0.9deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>En tan solo unas semanas, pasaron de no saber utilizar un ordenador a{' '}
                <strong className="text-ink">crear sus propios juegos y proyectos digitales</strong>.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>María</span>
                <span className="mt-1 block text-xs text-ink-3">Madre de alumnas de 5º y 6º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '22px 40px 28px 32px / 40px 26px 32px 22px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink  rotate-[-0.3deg] md:rotate-[-0.6deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>
                <strong className="text-ink">Creó su primer videojuego</strong> y estaba orgullosísimo de presentarlo en
                la demo. Volvía a casa ilusionado después de cada clase y seguía construyendo.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Natasha</span>
                <span className="mt-1 block text-xs text-ink-3">Madre de un alumno de 4º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '26px 34px 22px 40px / 34px 24px 38px 26px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[-0.5deg] md:rotate-[-1.1deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>Es impresionante cómo logra que los niños no solo entiendan qué es la
                IA, sino que quieran aprender más y <strong className="text-ink">crear sus propios proyectos</strong>.
                Un 10/10.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Cristina</span>
                <span className="mt-1 block text-xs text-ink-3">Madre de un alumno de 5º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '38px 22px 36px 24px / 24px 40px 22px 34px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[0.4deg] md:rotate-[0.9deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>Antes tienen que{' '}
                <strong className="text-ink">imaginar qué quieren hacer</strong> y aprender a dar las instrucciones
                adecuadas para conseguirlo.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Paula</span>
                <span className="mt-1 block text-xs text-ink-3">Madre de un alumno de 4º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '22px 40px 28px 32px / 40px 26px 32px 22px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[-0.3deg] md:rotate-[-0.6deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>Lo que más me gustó es que el primer paso era que{' '}
                <strong className="text-ink">ellos mismos pensaran una idea</strong>, y luego desarrollarla con la IA.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Hannah</span>
                <span className="mt-1 block text-xs text-ink-3">Madre de una alumna de 2º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '26px 34px 22px 40px / 34px 24px 38px 26px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[-0.5deg] md:rotate-[-1.1deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>Un entorno seguro, cercano y motivador donde los niños exploran la IA.
                Brian es un profesor paciente y entusiasta que{' '}
                <strong className="text-ink">sabe hacer fáciles las ideas complejas</strong>.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Tom</span>
                <span className="mt-1 block text-xs text-ink-3">Padre de un alumno de 4º</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '38px 22px 36px 24px / 24px 40px 22px 34px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[0.4deg] md:rotate-[0.9deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>
                <strong className="text-ink">Conocimiento disfrazado de diversión</strong>. Le ha encantado, ha
                aprendido y quiere seguir avanzando.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Esther</span>
                <span className="mt-1 block text-xs text-ink-3">Madre de un alumno de 2º</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
      <section id="rhythm" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Cómo funciona el curso</h2>
              <p className="text-ink-2 leading-relaxed mb-6">
                El programa sigue el calendario de cada colegio durante el curso escolar.
              </p>
              <div className="relative space-y-5 pl-8 before:absolute before:left-[0.6875rem] before:top-2 before:h-[calc(100%-1rem)] before:w-[2px] before:bg-ink/15">
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Cada sesión
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">
                    Una sesión, un bloque de construcción
                  </h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Instrucción corta y trabajo guiado en proyectos en grupo pequeño. Los niños salen de cada sesión con
                    progreso visible.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Cada mes
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Un proyecto nuevo</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Los niños trabajan en un nuevo proyecto cada mes, con acompañamiento y un grupo pequeño de alumnos
                    de AI Makers Lab.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Demo Day
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Presentar ante público real</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Los niños presentan lo que han construido a familia y amigos: demos estilo startup, público real.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-organic-lg bg-linen p-5 md:p-7">
              <h3 className="font-display font-normal text-xl mb-3">Qué aprenden los niños</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Planificar como un arquitecto</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Los niños eligen una idea, la dividen en pasos y dan a la IA el contexto que necesita para ayudar a
                    construirla.
                  </p>
                </div>
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Construir y depurar</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Convierten un plan en algo real y aprenden qué hacer cuando el resultado es incorrecto, confuso o no
                    funciona.
                  </p>
                </div>
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Probar e iterar</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Otros niños prueban el proyecto. Aprenden a detectar lo que no está claro, usar feedback y
                    mejorarlo.
                  </p>
                </div>
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Usar la IA con responsabilidad</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Cuándo usar la IA, cuándo no, y cómo verificar lo que produce. Críticos, no dependientes.
                  </p>
                </div>
              </div>
              <div className="mt-3 rounded-organic-md bg-butter px-5 py-4 shadow-stroke">
                <h4 className="font-display text-base font-normal text-ink mb-2">Demo Day</h4>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Las familias vienen a ver demos tipo startup. Es el momento en que los padres ven lo que sus hijos han
                  creado.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
            >
              Apúntate
            </a>
            <p className="text-ink-3 text-sm font-medium mt-3">Grupos pequeños</p>
          </div>
        </div>
      </section>
      <section id="groups" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">Grupos por curso</h2>
          <p className="text-ink-3 mb-8 text-center">
            Grupos pequeños, organizados por curso para que el reto y el apoyo se adapten a cada edad.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-organic-lg bg-white p-5 text-center shadow-stroke">
              <h3 className="font-display text-lg font-normal text-ink mb-1">Constructores 2º–3º</h3>
              <p className="text-sm text-ink-2">2º–3º de Primaria</p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 text-center shadow-stroke">
              <h3 className="font-display text-lg font-normal text-ink mb-1">Constructores 4º–6º</h3>
              <p className="text-sm text-ink-2">4º–6º de Primaria</p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 text-center shadow-stroke">
              <h3 className="font-display text-lg font-normal text-ink mb-1">Constructores ESO</h3>
              <p className="text-sm text-ink-2">ESO en adelante</p>
            </div>
          </div>
          <p className="mt-8 text-center text-ink-2">
            Cada colegio elige: en inglés con apoyo en español, o íntegramente en español.
          </p>
        </div>
      </section>
      <section className="relative h-72 md:h-96 overflow-hidden flex items-center">
        <img
          src="/blog/demo-day-cohort-1.jpg"
          alt="Familias viendo a un niño presentar su proyecto en el Demo Day"
          className="object-cover h-full w-full"
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectPosition: '30% 60%' }}
          loading="lazy"
          decoding="async"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-plum/70" />
        <div className="relative z-10 w-full px-6 text-center">
          <h2 className="font-display text-2xl md:text-4xl font-normal text-paper leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] max-w-3xl mx-auto">
            Este curso, tu hijo construirá <span className="text-highlighter">algo real.</span>
          </h2>
        </div>
      </section>
      <section id="instructor" className="scroll-mt-28 py-20 px-6 bg-linen border-y border-ink/15">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-normal text-ink mb-8 text-center">Instructor</h2>
          <div className="rounded-organic-lg p-8 bg-white text-ink shadow-stroke">
            <div className="flex items-center gap-4 mb-6 md:hidden">
              <div className="relative aspect-square w-20 flex-shrink-0 overflow-hidden rounded-organic-md shadow-stroke">
                <img
                  src="/brian-profile.png"
                  alt="Brian Greene"
                  className="aspect-square object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="80px"
                />
              </div>
              <h3 className="font-display text-xl font-normal">Brian Greene</h3>
            </div>
            <div className="hidden md:flex gap-8 items-start">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="relative aspect-square w-40 overflow-hidden rounded-organic-lg shadow-stroke">
                  <img
                    src="/brian-profile.png"
                    alt="Brian Greene"
                    className="aspect-square object-cover h-full w-full"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    loading="lazy"
                    decoding="async"
                    sizes="160px"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-normal">Brian Greene</h3>
              </div>
              <div className="min-w-0">
                <p className="mb-6 leading-relaxed text-ink-2">
                  Brian aporta más de 15 años de experiencia en educación y tecnología. Como Director de la escuela de
                  Udacity en Nueva York lanzó el primer programa híbrido presencial de su tipo, y ha enseñado en NYU,
                  Pratt y La Nave Nodriza en Madrid. Ha construido productos en Etsy, Bumble y Udacity usados por
                  cientos de millones de personas. Los niños aprenden con las mismas herramientas y métodos que él usa
                  en el trabajo real.
                </p>
                <div className="flex flex-wrap items-center gap-8">
                  <img
                    src="/logos/etsy-logo.png"
                    alt="Etsy"
                    className="h-7 w-auto"
                    loading="lazy"
                    decoding="async"
                    width="80"
                    height="32"
                  />
                  <img
                    src="/logos/bumble-logo.png"
                    alt="Bumble"
                    className="h-7 w-auto"
                    loading="lazy"
                    decoding="async"
                    width="100"
                    height="32"
                  />
                  <img
                    src="/logos/streamyard-logo-white.svg"
                    alt="StreamYard"
                    className="h-5 w-auto"
                    style={{ filter: 'invert(1) brightness(1.45)', opacity: '0.9' }}
                    loading="lazy"
                    decoding="async"
                    width="186"
                    height="29"
                  />
                  <img
                    src="/logos/meetup-logo.png"
                    alt="Meetup"
                    className="h-7 w-auto"
                    loading="lazy"
                    decoding="async"
                    width="100"
                    height="32"
                  />
                  <img
                    src="/logos/udacity-logo.png"
                    alt="Udacity"
                    className="h-5 w-auto"
                    loading="lazy"
                    decoding="async"
                    width="100"
                    height="32"
                  />
                </div>
              </div>
            </div>
            <div className="md:hidden">
              <p className="mb-6 leading-relaxed text-ink-2">
                Brian aporta más de 15 años de experiencia en educación y tecnología. Como Director de la escuela de
                Udacity en Nueva York lanzó el primer programa híbrido presencial de su tipo, y ha enseñado en NYU,
                Pratt y La Nave Nodriza en Madrid. Ha construido productos en Etsy, Bumble y Udacity usados por cientos
                de millones de personas. Los niños aprenden con las mismas herramientas y métodos que él usa en el
                trabajo real.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <img
                  src="/logos/etsy-logo.png"
                  alt="Etsy"
                  className="h-6 w-auto"
                  loading="lazy"
                  decoding="async"
                  width="80"
                  height="32"
                />
                <img
                  src="/logos/bumble-logo.png"
                  alt="Bumble"
                  className="h-6 w-auto"
                  loading="lazy"
                  decoding="async"
                  width="100"
                  height="32"
                />
                <img
                  src="/logos/streamyard-logo-white.svg"
                  alt="StreamYard"
                  className="h-4 w-auto"
                  style={{ filter: 'invert(1) brightness(1.45)', opacity: '0.9' }}
                  loading="lazy"
                  decoding="async"
                  width="186"
                  height="29"
                />
                <img
                  src="/logos/meetup-logo.png"
                  alt="Meetup"
                  className="h-6 w-auto"
                  loading="lazy"
                  decoding="async"
                  width="100"
                  height="32"
                />
                <img
                  src="/logos/udacity-logo.png"
                  alt="Udacity"
                  className="h-4 w-auto"
                  loading="lazy"
                  decoding="async"
                  width="100"
                  height="32"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Preguntas frecuentes</h2>
          <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Para qué edades es la extraescolar?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  De 7 a 14 años, de 2º de Primaria a 2º de ESO. Organizamos los grupos por curso (2º–3º, 4º–6º y 1º–2º
                  de ESO) para que el reto y el apoyo se adapten a la edad.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Necesitan experiencia previa con IA o programación?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  No se necesita experiencia en programación, robótica o IA: solo curiosidad y ganas de experimentar.
                  Empezamos desde lo básico, y niños principiantes han presentado proyectos terminados en{' '}
                  <Link
                    to="/es/blog/demo-day-constructores"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Demo Day
                  </Link>
                  .
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cuál es el horario?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Cada colegio fija su horario dentro del curso escolar. Pregunta en tu colegio, o escríbenos y te
                  contamos dónde se imparte.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cuánto cuesta?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Cada colegio colaborador fija el precio de su programa. Los niños se quedan con todo lo que
                  construyen.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Dónde se dan las clases?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  En colegios colaboradores. Ahora mismo funciona en El Valle y en King’s College, y organizamos
                  campamentos en Alicante.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿En qué idioma se enseña?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Cada colegio elige: en inglés con apoyo en español, o íntegramente en español. El instructor es
                  bilingüe.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué va a construir mi hijo?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  <Link
                    to="/es/proyectos"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Proyectos reales
                  </Link>{' '}
                  que funcionan y se pueden compartir: apps, juegos, cómics, historias. Los niños trabajan en un nuevo
                  proyecto cada mes, con acompañamiento y un grupo pequeño.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Es la IA segura para niños?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Sí, con supervisión y formación. Los niños usan Spark, nuestra propia plataforma supervisada de IA,
                  además de acceso guiado a herramientas como Claude cuando encajan con el proyecto. Enseñamos uso
                  responsable: cuándo usar la IA, cuándo no, y cómo verificar lo que produce.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿En qué se diferencia de una extraescolar de robótica o programación?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Las extraescolares de{' '}
                  <Link
                    to="/es/robotica-vs-ia-para-ninos"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    robótica
                  </Link>{' '}
                  enseñan a montar kits. Las de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas
                  con IA: la habilidad base que se aplica a todo, incluida la robótica.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué necesita traer mi hijo?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Depende del colegio: los dispositivos se acuerdan con cada centro. Antes de la primera sesión te
                  decimos qué necesita tu hijo.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Hay opción de verano?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Sí. Nuestros próximos{' '}
                  <Link
                    to="/es/campamento-ia-alicante"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    campamentos
                  </Link>{' '}
                  son en Semana Santa y verano de 2027 en Alicante; anunciaremos las fechas pronto.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Puede AI Makers Lab impartirse en el colegio de mi hijo?</span>
                <svg
                  className="ml-4 h-5 w-5 flex-shrink-0 text-ember transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-5 leading-relaxed text-ink-2">
                <p>
                  Sí. Organizamos clubes extraescolares semanales, talleres y jornadas de IA con colegios. Si AI Makers
                  Lab todavía no está en tu centro, comparte nuestra{' '}
                  <Link
                    to="/es/colegios"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    página para colegios
                  </Link>{' '}
                  con la dirección o el AMPA, o escríbenos a info@aikidsclub.org y os ayudaremos a iniciar la
                  conversación.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function AfterSchoolPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
