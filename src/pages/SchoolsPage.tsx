import { Link } from 'react-router-dom'
import B2bForm from '@/components/sections/B2bForm'
import DrawnUnderlines from '@/components/sections/DrawnUnderlines'
import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'After-School AI Programs and Workshops for Schools | AI Makers Lab',
    description:
      'AI Makers Lab runs supervised, project-based AI programs for schools. Students build working apps, games, stories, and comics, then present them to their families at Demo Day. Featured in El Español.',
    path: '/schools',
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
        '@graph': [
          {
            '@type': 'Service',
            '@id': 'https://aimakerslab.org/schools#service',
            name: 'AI enrichment programs for schools — AI Makers Lab',
            description:
              'Supervised, project-based AI enrichment for schools: weekly after-school clubs, intro workshops, and camp days for students from 2nd grade Primaria through ESO.',
            serviceType: 'AI education enrichment program',
            provider: {
              '@type': 'Organization',
              name: 'AI Makers Lab',
              url: 'https://aimakerslab.org',
              email: 'info@aikidsclub.org',
              telephone: '+34691855591',
            },
            areaServed: [
              { '@type': 'Country', name: 'Spain' },
              { '@type': 'Country', name: 'United States' },
            ],
            audience: { '@type': 'EducationalAudience', educationalRole: 'school' },
            availableLanguage: ['en', 'es'],
            url: 'https://aimakerslab.org/schools',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/schools#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What formats can this run in?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A weekly after-school club at your school, a one-off intro workshop or AI day, or a camp day / intensive block. Formats range from a single session to term blocks and full-year programs.',
                },
              },
              {
                '@type': 'Question',
                name: 'What does it cost the school?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The weekly program can usually run at no direct cost to the school. We agree the enrollment, administration, and billing model with each school or extracurricular partner. Workshops and AI days are quoted separately for each school.',
                },
              },
              {
                '@type': 'Question',
                name: 'Why now, and not in a year or two?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Because directing AI well is a skill, and skills take practice. Students who start now have years of practice behind them by the time it counts.',
                },
              },
              {
                '@type': 'Question',
                name: 'What ages and grades is it for?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'From 2nd grade Primaria through ESO. Groups are organized by grade band (2º–3º, 4º–6º, and ESO) so the challenge and support match each age.',
                },
              },
              {
                '@type': 'Question',
                name: 'What language is it delivered in?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'English, Spanish, or bilingual, depending on the group. We agree the primary language with each school so the format fits its students and families.',
                },
              },
              {
                '@type': 'Question',
                name: 'How is AI use supervised?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Every session is instructor-led. Students create in Spark, our own platform built for kids: the instructor controls when it is available and sees every project. Professional tools come in with guidance when a project needs them. We teach when to use AI, when not to, and how to verify what it produces.',
                },
              },
              {
                '@type': 'Question',
                name: 'What does the school need to provide?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A classroom with wifi, communication to families, and a point of contact. We handle curriculum, instruction, tools, and Demo Day. Device logistics are worked out per school: school laptops usually work if they allow browser access to the tools.',
                },
              },
              {
                '@type': 'Question',
                name: 'What do students actually produce?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Working projects: apps, games, comics, stories. Students present them at Demo Day: startup-style demos in front of families. See real examples on our projects page.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is this coding or robotics?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Neither. Robotics teaches kids to assemble kits; coding classes teach syntax. AI Makers Lab teaches students to direct machines with AI: the base skill that applies to both, and to everything else.',
                },
              },
              {
                '@type': 'Question',
                name: 'How do we start?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Fill in the interest form below with your school and role, and we’ll get back to you to set up a short conversation and scope the right format. Prefer WhatsApp or email? Also fine: info@aikidsclub.org.',
                },
              },
            ],
          },
        ],
      },
    ],
  },
  es: {
    title: 'Extraescolares y talleres de IA para colegios | AI Makers Lab',
    description:
      'AI Makers Lab imparte programas de IA supervisados y basados en proyectos para colegios. Los alumnos construyen apps, juegos, historias y cómics que funcionan y los presentan a sus familias en el Demo Day. Aparecido en El Español.',
    path: '/es/colegios',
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
            '@type': 'Service',
            '@id': 'https://aimakerslab.org/es/colegios#service',
            name: 'Programas de IA para colegios — AI Makers Lab',
            description:
              'Programas de IA supervisados y basados en proyectos para colegios: extraescolares semanales, talleres de introducción y jornadas de campamento para alumnos de 2º de Primaria a ESO.',
            serviceType: 'Programa educativo de inteligencia artificial',
            provider: {
              '@type': 'Organization',
              name: 'AI Makers Lab',
              url: 'https://aimakerslab.org',
              email: 'info@aikidsclub.org',
              telephone: '+34691855591',
            },
            areaServed: [
              { '@type': 'Country', name: 'Spain' },
              { '@type': 'Country', name: 'United States' },
            ],
            audience: { '@type': 'EducationalAudience', educationalRole: 'school' },
            availableLanguage: ['en', 'es'],
            url: 'https://aimakerslab.org/es/colegios',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/es/colegios#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: '¿En qué formatos puede funcionar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Un club extraescolar semanal en el centro, un taller de introducción o jornada de IA, o un día de campamento / bloque intensivo. Los formatos van desde una sesión única hasta bloques trimestrales y programas de curso completo.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuánto le cuesta al colegio?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'La extraescolar semanal normalmente puede organizarse sin coste directo para el colegio. Acordamos con cada centro o empresa de extraescolares cómo gestionar las inscripciones, la administración y los cobros. Los talleres y jornadas de IA se presupuestan por separado para cada centro.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Por qué ahora y no dentro de un año o dos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Porque dirigir bien la IA es una habilidad, y las habilidades requieren práctica. Los alumnos que empiezan ahora llegarán con años de práctica cuando de verdad cuente.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Para qué edades y cursos es?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'De 2º de Primaria a ESO. Los grupos se organizan por curso (2º–3º, 4º–6º y ESO) para que el reto y el apoyo se adapten a cada edad.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué idioma se imparte?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En inglés, español o de forma bilingüe, según el grupo. Acordamos el idioma principal con cada colegio para que el formato encaje con sus alumnos y familias.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cómo se supervisa el uso de la IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Todas las sesiones las dirige el instructor. Los alumnos crean en Spark, nuestra plataforma hecha para niños: el instructor controla cuándo está disponible y ve todos los proyectos. Las herramientas profesionales entran con guía cuando el proyecto las necesita. Enseñamos cuándo usar la IA, cuándo no, y cómo verificar lo que produce.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué necesita aportar el colegio?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Un aula con wifi, comunicación a las familias y una persona de contacto. Nosotros ponemos el currículo, la instrucción, las herramientas y el Demo Day. La logística de dispositivos se acuerda con cada colegio: los portátiles del centro normalmente funcionan si permiten acceso del navegador a las herramientas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué producen realmente los alumnos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Proyectos que funcionan: apps, juegos, cómics, historias. Los alumnos los presentan en Demo Day: demos estilo startup delante de las familias. Mira ejemplos reales en nuestra página de proyectos.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Esto es programación o robótica?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Ninguna de las dos. La robótica enseña a montar kits; las clases de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas con IA: la habilidad base que se aplica a las dos, y a todo lo demás.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cómo empezamos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Rellena el formulario de interés de abajo con tu colegio y tu rol, y os responderemos para concretar una conversación corta y definir el formato adecuado. ¿Preferís WhatsApp o email? También vale: info@aikidsclub.org.',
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
      <section className="relative flex items-center bg-paper [margin-top:var(--header-h)] [min-height:calc(70svh_-_var(--header-h))]">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <div className="grid min-w-0 items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-12 xl:grid-cols-[1fr_1fr]">
            <div className="min-w-0">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">
                For schools and parent associations
              </p>
              <h1
                data-underline-host="colegios-hero"
                className="relative font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight"
              >
                Your students learn to{' '}
                <span data-underline-target="true" className="relative z-10">
                  think and build
                </span>{' '}
                with AI
              </h1>
              <p className="mb-8 max-w-[52ch] text-base md:text-lg text-ink-2 leading-relaxed">
                AI Makers Lab runs a complete, supervised AI education program at your school for students from 2nd
                grade Primaria through ESO, in English, Spanish, or both. We provide the curriculum, instructor, tools,
                and Demo Days. Your school provides a classroom and introduces the program to parents; we handle the
                rest.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <a
                  href="#school-contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
                >
                  Get started
                </a>
                <a
                  href="#proof"
                  className="inline-flex min-h-[48px] items-center justify-center px-5 py-3 text-sm font-semibold text-ink-2 hover:text-ink transition-colors"
                >
                  See student projects{' '}
                  <span className="ml-1.5" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
              <div className="@container mt-2">
                <div className="border-t border-ink/15 pt-4">
                  <div className="flex w-fit items-center gap-2 @[380px]:gap-3">
                    <span className="shrink-0 whitespace-nowrap pb-[0.72px] font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-ink-3">
                      Featured in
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
                        className="h-auto w-[76px] transition-opacity @[290px]:w-[96px] @[380px]:w-[140px] opacity-70 group-hover:opacity-100"
                      />
                    </a>
                    <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-ink-4" aria-hidden="true" />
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
                        className="h-auto w-[80px] transition-opacity @[290px]:w-[101px] @[380px]:w-[147px] opacity-70 group-hover:opacity-100"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <img
                src="/ai-kids-club/IMG_7290-spark-screen.webp"
                alt="A student building her app in Spark, projected on the wall of an AI Makers Lab session at Torre Juana"
                className="aspect-landscape w-full rounded-organic-lg object-cover shadow-[0_0_0_3px_#16110E,12px_12px_0_rgba(22,17,14,0.13)]"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="text-center">
            <h2 className="font-display font-normal text-2xl md:text-3xl ">What Parents Say</h2>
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
                <span className="text-lg font-bold text-ink">5.0 on Google</span>
              </a>
            </div>
          </header>
          <div className="scrollbar-hide -mx-5 flex snap-x scroll-p-5 items-start gap-5 overflow-x-auto px-5 pb-5 pt-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-2 md:py-3">
            <blockquote
              style={{ borderRadius: '26px 34px 22px 40px / 34px 24px 38px 26px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink  rotate-[-0.5deg] md:rotate-[-1.1deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>The patience and care Brian and Ariana bring make something that would
                feel cold to adults <strong className="text-ink">almost magical</strong> for the kids.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Hector</span>
                <span className="mt-1 block text-xs text-ink-3">Dad, 3rd grader</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '38px 22px 36px 24px / 24px 40px 22px 34px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink  rotate-[0.4deg] md:rotate-[0.9deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>In a few weeks they went from not knowing how to use a computer to{' '}
                <strong className="text-ink">creating their own games and digital projects</strong>.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>María</span>
                <span className="mt-1 block text-xs text-ink-3">Mom, 5th and 6th graders</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '22px 40px 28px 32px / 40px 26px 32px 22px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink  rotate-[-0.3deg] md:rotate-[-0.6deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>He <strong className="text-ink">built his very first game</strong> and
                was so proud to present it at the demo. He came home excited after each class and kept building.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Natasha</span>
                <span className="mt-1 block text-xs text-ink-3">Mom, 4th grader</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '26px 34px 22px 40px / 34px 24px 38px 26px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[-0.5deg] md:rotate-[-1.1deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>It's impressive how it gets kids to not just understand AI, but want to
                learn more and <strong className="text-ink">create their own projects</strong>. A 10/10.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Cristina</span>
                <span className="mt-1 block text-xs text-ink-3">Mom, 5th grader</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '38px 22px 36px 24px / 24px 40px 22px 34px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[0.4deg] md:rotate-[0.9deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>First they have to{' '}
                <strong className="text-ink">imagine what they want to make</strong> and learn to give the right
                instructions to get there.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Paula</span>
                <span className="mt-1 block text-xs text-ink-3">Mom, 4th grader</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '22px 40px 28px 32px / 40px 26px 32px 22px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[-0.3deg] md:rotate-[-0.6deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>What I liked most was that the first step was for them to{' '}
                <strong className="text-ink">think up an idea themselves</strong>, then develop it with AI.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Hannah</span>
                <span className="mt-1 block text-xs text-ink-3">Mom, 2nd grader</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '26px 34px 22px 40px / 34px 24px 38px 26px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[-0.5deg] md:rotate-[-1.1deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>A safe, supportive, and engaging environment where the children could
                explore AI. Brian is a patient and enthusiastic teacher who knows how to{' '}
                <strong className="text-ink">make complex ideas easy to understand</strong>.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Tom</span>
                <span className="mt-1 block text-xs text-ink-3">Dad, 4th grader</span>
              </footer>
            </blockquote>
            <blockquote
              style={{ borderRadius: '38px 22px 36px 24px / 24px 40px 22px 34px' }}
              className="flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink md:hidden rotate-[0.4deg] md:rotate-[0.9deg]"
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>
                <strong className="text-ink">Knowledge disguised as fun</strong>. He loved it, learned a lot, and wants
                to keep going.
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>Esther</span>
                <span className="mt-1 block text-xs text-ink-3">Mom, 2nd grader</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
      <section id="why" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  scroll-mt-28">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-center">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-flame">Why now</p>
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4 text-paper">
              AI is not their future. It’s their present.
            </h2>
            <p className="text-paper/70 leading-relaxed text-lg">
              Making something used to mean years of syntax and tooling first. That barrier is coming down, and what now
              decides whether the result is any good is judgment: knowing what you want, giving the machine what it
              cannot know, and telling whether what came back is right. That judgment is what we teach. AI Makers Lab is
              a supervised AI education program where students turn their own ideas into working apps, games, stories,
              and images. It works equally for the student who already builds things at home and for the student who has
              never used a computer. The skill is just as critical for both.
            </p>
          </div>
        </div>
      </section>
      <section id="proof" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">What students build</h2>
          <p className="text-ink-3 mb-8 text-center">
            Real student projects, most built with no prior experience. Open one and try it.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/projects/pixel-palace"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/palace-background-card.webp"
                alt="Pixel Palace — a retro arcade with six playable games, built by a 6th grader"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="font-display text-xl font-normal mb-1">Pixel Palace</h3>
                <p className="text-paper/90 text-sm mb-1">A retro arcade with 6 playable games</p>
                <p className="text-paper/70 text-xs">Built by a 6th grader</p>
              </div>
            </Link>
            <Link
              to="/projects/shadowlight"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/shadowlight-cover-card.webp"
                alt="ShadowLight — a complete superhero comic book, built by a 2nd grader"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="font-display text-xl font-normal mb-1">ShadowLight</h3>
                <p className="text-paper/90 text-sm mb-1">A complete superhero comic book</p>
                <p className="text-paper/70 text-xs">Built by a 2nd grader</p>
              </div>
            </Link>
            <Link
              to="/projects/halloween"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/halloween-cover-card.webp"
                alt="Halloween House — a seven-chapter mystery novel, built by 4th and 5th graders"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="font-display text-xl font-normal mb-1">Halloween House</h3>
                <p className="text-paper/90 text-sm mb-1">A 7-chapter mystery novel</p>
                <p className="text-paper/70 text-xs">Built by 4th and 5th graders</p>
              </div>
            </Link>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-4 py-2.5 text-sm rounded-cut bg-white text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_rgba(22,17,14,0.22)] hover:bg-butter hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] "
            >
              See all projects
            </Link>
          </div>
        </div>
      </section>
      <section id="thinking" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">The method</p>
            <h2
              data-underline-host="colegios-thinking"
              className="relative font-display font-normal text-2xl md:text-3xl mb-4"
            >
              Rooted in{' '}
              <span data-underline-target="true" className="relative z-10">
                critical thinking
              </span>
            </h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              AI makes things fast. The thinking is what makes them good. We teach these concepts directly, in guided
              sessions with the laptops closed, then every project and theme puts them back to work, reinforcing and
              deepening them across the year. Every session is built that way, on screen and off.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Paper before screens</h3>
              <p className="text-ink-2 leading-relaxed">
                Sessions run on group discussion, whiteboard planning, and pen-and-paper exercises as much as on
                screens. The plan is the student’s before the AI helps build it.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Clear instructions</h3>
              <p className="text-ink-2 leading-relaxed">
                Every project starts as the student’s instructions: what happens, where, in what mood. Describing what
                you want precisely enough for a machine to build it is what professionals call prompt engineering.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">The right context</h3>
              <p className="text-ink-2 leading-relaxed">
                Good results mean giving the AI the right details and references, and noticing what it’s missing.
                Professionals call this context engineering.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Confident isn’t the same as right</h3>
              <p className="text-ink-2 leading-relaxed">
                Students learn early that AI will say anything with total confidence. The habit we train: evaluate what
                comes back: is it good, is it right, is it what you asked for?
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Students test each other’s work</h3>
              <p className="text-ink-2 leading-relaxed">
                Classmates use each other’s projects without explanations, then leave written feedback on sticky notes.
                Real user testing, at kid scale.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Explain it out loud</h3>
              <p className="text-ink-2 leading-relaxed">
                Before Demo Day, students rehearse a short presentation in pairs: who am I, what did I make, why.
                Defending decisions is part of the method.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/blog/creator-kid-drawing.jpg"
                  alt="A young student drawing a project plan by hand in an AI Makers Lab session"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">The plan starts on paper.</figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/blog/creator-drawing-to-ai.jpg"
                  alt="A child’s hand-drawn house next to a tablet showing the same idea built with AI"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">The same idea, built with AI.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section
        id="spark"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">The platform</p>
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">
              Students create in Spark, our own AI platform for kids
            </h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              Spark is the platform we built from the ground up for children’s AI programs, and every AI Makers Lab
              session runs on it. Students use it to create working apps and games, illustrated stories and comics, and
              images, including turning their own paper drawings into digital art.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Designed for kids, not adapted</h3>
              <p className="text-ink-2 leading-relaxed">
                Spark is not an adult chatbot with a filter. Kids create in guided, age-appropriate experiences: no open
                signup, no kid-to-kid chat, and the instructor enrolls every account.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">The instructor holds the keys</h3>
              <p className="text-ink-2 leading-relaxed">
                Instructors control when Spark is available, see every student’s projects from their dashboard, and
                approve anything before it leaves the class.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Private by default, playable when shared</h3>
              <p className="text-ink-2 leading-relaxed">
                Student work stays private until shared. Approved projects publish as a safe, frozen copy at a link
                families and schools can open and try.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="safety" className="relative  py-14 md:py-20 px-5 md:px-6 bg-sky-tint text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Safety and responsible AI use</h2>
          <p className="text-ink-2 leading-relaxed text-lg mb-6">
            The instructor leads every session and controls every AI tool students touch. What we add on top of Spark’s
            safeguards is teaching: when to use AI, when not to, and how to verify what it produces. Students learn to
            be critical, not dependent. No shortcuts on homework. No outsourcing their thinking. Creating, not
            consuming.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Small groups</h4>
              <p className="text-ink-2 leading-relaxed">
                Group size is agreed with the school and depends on the age band: 2º–3º Primaria, 4º–6º Primaria, and
                ESO.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Professional tools, guided</h4>
              <p className="text-ink-2 leading-relaxed">
                When a project calls for real professional tools, students use them with the instructor. Never open,
                unsupervised chatbots.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Language options</h4>
              <p className="text-ink-2 leading-relaxed">
                English, Spanish, or bilingual delivery depending on the group.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Visible outcomes</h4>
              <p className="text-ink-2 leading-relaxed">
                Every program ends with student projects families can see and try, presented at Demo Day.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="formats" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">How it runs at your school</h2>
          <p className="text-ink-3 mb-8 text-center">
            The weekly program is the heart of it. A full school-year curriculum built to teach six critical AI skills:
            planning and decomposition, prompt engineering, context engineering, critical evaluation, iteration, and
            debugging. New project themes and lessons each month put them into practice. Other formats fit around the
            school calendar.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">The program: a weekly AI club at your school</h3>
              <p className="text-ink-2 leading-relaxed">
                A weekly extraescolar during the school year: small groups by grade band, a new project theme each month
                to embed the core concepts, and two Demo Days a year: winter and late spring. The program can usually
                run at no direct cost to the school. We agree the enrollment, administration, and billing model with
                each school or extracurricular partner.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">
                Also available: workshops, AI days, and intensives
              </h3>
              <p className="text-ink-2 leading-relaxed">
                A guided session or themed AI day at your school, or holiday camp days and short intensive blocks.
                Scoped per school, as a taster or a complement to the weekly program.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/ai-kids-club/IMG_7294-hero.webp"
                  alt="Students building projects on laptops in a small-group AI Makers Lab session"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">
                A weekly session: small groups, one instructor.
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/blog/demo-day-venue-above.jpg"
                  alt="A student presenting at Demo Day under the stone arches of Torre Juana, Alicante"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">Demo Day: students present to their families.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section
        id="logistics"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-8 text-center">
            What we bring, what you need
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-6 md:p-7 shadow-stroke">
              <h3 className="font-display font-normal text-xl mb-4">AI Makers Lab provides</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Curriculum and session plans
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />A trained,
                  bilingual AI Makers Lab instructor for every session
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Spark, our own kids-first AI platform, plus guided access to professional tools
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Demo Days, where students present their projects to families
                </li>
              </ul>
            </div>
            <div className="rounded-organic-lg bg-white p-6 md:p-7 shadow-stroke">
              <h3 className="font-display font-normal text-xl mb-4">The school provides</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />A
                  classroom with wifi
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Communication to families about the program
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />A point of
                  contact for scheduling and sign-ups
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section
        id="faq"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Questions from schools</h2>
          <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What formats can this run in?</span>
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
                  A weekly after-school club at your school, a one-off intro workshop or AI day, or a camp day /
                  intensive block. Formats range from a single session to term blocks and full-year programs.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What does it cost the school?</span>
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
                  The weekly program can usually run at no direct cost to the school. We agree the enrollment,
                  administration, and billing model with each school or extracurricular partner. Workshops and AI days
                  are quoted separately for each school.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Why now, and not in a year or two?</span>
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
                  Because directing AI well is a skill, and skills take practice. Students who start now have years of
                  practice behind them by the time it counts.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What ages and grades is it for?</span>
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
                  From 2nd grade Primaria through ESO. Groups are organized by grade band (2º–3º, 4º–6º, and ESO) so the
                  challenge and support match each age.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What language is it delivered in?</span>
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
                  English, Spanish, or bilingual, depending on the group. We agree the primary language with each school
                  so the format fits its students and families.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">How is AI use supervised?</span>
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
                  Every session is instructor-led. Students create in Spark, our own platform built for kids: the
                  instructor controls when it is available and sees every project. Professional tools come in with
                  guidance when a project needs them. We teach when to use AI, when not to, and how to verify what it
                  produces.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What does the school need to provide?</span>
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
                  A classroom with wifi, communication to families, and a point of contact. We handle curriculum,
                  instruction, tools, and Demo Day. Device logistics are worked out per school: school laptops usually
                  work if they allow browser access to the tools.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What do students actually produce?</span>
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
                  Working projects: apps, games, comics, stories. Students present them at Demo Day: startup-style demos
                  in front of families. See real examples on our{' '}
                  <Link
                    to="/projects"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    projects page
                  </Link>
                  .
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Is this coding or robotics?</span>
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
                  Neither.{' '}
                  <Link
                    to="/robotics-vs-ai-for-kids"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Robotics
                  </Link>{' '}
                  teaches kids to assemble kits; coding classes teach syntax. AI Makers Lab teaches students to direct
                  machines with AI: the base skill that applies to both, and to everything else.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">How do we start?</span>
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
                  Fill in the{' '}
                  <a
                    href="#school-contact"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    interest form below
                  </a>{' '}
                  with your school and role, and we’ll get back to you to set up a short conversation and scope the
                  right format. Prefer WhatsApp or email? Also fine: info@aikidsclub.org.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section id="instructor" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-8 text-center">Who’s behind it</h2>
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
                    Brian founded AI Makers Lab and built Spark, the supervised platform students create on. He has 15+
                    years in education and technology: as Director of Udacity's NYC School he launched the first
                    in-person hybrid program, has taught at NYU, Pratt, and La Nave Nodriza in Madrid, and built
                    products at Etsy, Bumble, and Udacity used by hundreds of millions of people. He designed the
                    curriculum every AI Makers Lab program runs on, and leads the current Alicante programs himself.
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
                  Brian founded AI Makers Lab and built Spark, the supervised platform students create on. He has 15+
                  years in education and technology: as Director of Udacity's NYC School he launched the first in-person
                  hybrid program, has taught at NYU, Pratt, and La Nave Nodriza in Madrid, and built products at Etsy,
                  Bumble, and Udacity used by hundreds of millions of people. He designed the curriculum every AI Makers
                  Lab program runs on, and leads the current Alicante programs himself.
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
        </div>
      </section>
      <section
        id="school-contact"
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
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-3 text-paper">
                Bring it to your school or community
              </h2>
              <p className="text-paper/70 leading-relaxed mb-8">
                Tell us your school or organization and your role, and we’ll get in touch to explore what a partnership
                could look like.
              </p>
            </div>
            <div id="b2b-form-slot" className="mx-auto max-w-3xl">
              <B2bForm form="school" lang="en" />
            </div>
            <p className="mt-8 text-sm text-paper/70">
              Prefer to write directly?{' '}
              <a
                href="https://wa.me/34691855591"
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                WhatsApp
              </a>{' '}
              ·{' '}
              <a
                href="mailto:info@aikidsclub.org?subject=AI%20Kids%20Club%20at%20our%20school"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                info@aikidsclub.org
              </a>
            </p>
            <p className="mt-6 text-sm text-paper/70">
              Want to operate your own AI Makers Lab? See the{' '}
              <Link
                to="/partners"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                partner program
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <DrawnUnderlines
        targets={[
          { host: 'colegios-hero', signature: 'Your students learn to think and build with AI' },
          { host: 'colegios-thinking', signature: 'Rooted in critical thinking' },
        ]}
      />
    </main>
  )
}

function Es() {
  return (
    <main>
      <section className="relative flex items-center bg-paper [margin-top:var(--header-h)] [min-height:calc(70svh_-_var(--header-h))]">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <div className="grid min-w-0 items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-12 xl:grid-cols-[1fr_1fr]">
            <div className="min-w-0">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">
                Para colegios y AMPAs
              </p>
              <h1
                data-underline-host="colegios-hero"
                className="relative font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight"
              >
                Tus alumnos aprenden a{' '}
                <span data-underline-target="true" className="relative z-10">
                  pensar y construir
                </span>{' '}
                con IA
              </h1>
              <p className="mb-8 max-w-[52ch] text-base md:text-lg text-ink-2 leading-relaxed">
                AI Makers Lab lleva a tu colegio un programa completo y supervisado de educación en IA para alumnos de
                2º de Primaria a ESO, impartido en inglés, español o de forma bilingüe. Nosotros ponemos el currículo,
                el instructor, las herramientas y el Demo Day. El colegio pone un aula y lo comunica a las familias;
                nosotros nos encargamos del resto.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <a
                  href="#school-contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
                >
                  Empezar
                </a>
                <a
                  href="#proof"
                  className="inline-flex min-h-[48px] items-center justify-center px-5 py-3 text-sm font-semibold text-ink-2 hover:text-ink transition-colors"
                >
                  Ver proyectos de alumnos{' '}
                  <span className="ml-1.5" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
              <div className="@container mt-2">
                <div className="border-t border-ink/15 pt-4">
                  <div className="flex w-fit items-center gap-2 @[380px]:gap-3">
                    <span className="shrink-0 whitespace-nowrap pb-[0.72px] font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-ink-3">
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
                        className="h-auto w-[76px] transition-opacity @[290px]:w-[96px] @[380px]:w-[140px] opacity-70 group-hover:opacity-100"
                      />
                    </a>
                    <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-ink-4" aria-hidden="true" />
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
                        className="h-auto w-[80px] transition-opacity @[290px]:w-[101px] @[380px]:w-[147px] opacity-70 group-hover:opacity-100"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-w-0 rotate-tilt-a">
              <img
                src="/ai-kids-club/IMG_7290-spark-screen.webp"
                alt="Una alumna construyendo su app en Spark, proyectada en la pared durante una sesión de AI Makers Lab en Torre Juana"
                className="aspect-landscape w-full rounded-organic-lg object-cover shadow-[0_0_0_3px_#16110E,12px_12px_0_rgba(22,17,14,0.13)]"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            </div>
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
      <section id="why" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  scroll-mt-28">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-center">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-flame">Por qué ahora</p>
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4 text-paper">
              La IA no es su futuro. Es su presente.
            </h2>
            <p className="text-paper/70 leading-relaxed text-lg">
              Hacer algo exigía antes años de sintaxis y herramientas. Esa barrera está cayendo, y lo que decide si el
              resultado es bueno es el criterio: saber qué quieres, darle a la máquina lo que no puede saber y
              distinguir si lo que devuelve está bien. Ese criterio es lo que enseñamos. AI Makers Lab es un programa
              supervisado de educación en IA donde los alumnos convierten sus propias ideas en apps, juegos, historias e
              imágenes que funcionan. Funciona igual de bien para el alumno que ya construye cosas en casa que para el
              que nunca ha usado un ordenador. La habilidad es igual de crítica para los dos.
            </p>
          </div>
        </div>
      </section>
      <section id="proof" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">
            Lo que construyen los alumnos
          </h2>
          <p className="text-ink-3 mb-8 text-center">
            Proyectos reales de alumnos, la mayoría sin experiencia previa. Abre uno y pruébalo.
          </p>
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
      <section id="thinking" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">El método</p>
            <h2
              data-underline-host="colegios-thinking"
              className="relative font-display font-normal text-2xl md:text-3xl mb-4"
            >
              Enraizado en el{' '}
              <span data-underline-target="true" className="relative z-10">
                pensamiento crítico
              </span>
            </h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              La IA hace las cosas rápido. El pensamiento es lo que las hace buenas. Enseñamos estos conceptos de forma
              directa, en sesiones guiadas con los portátiles cerrados, y después cada proyecto y cada tema los pone
              otra vez en práctica, reforzándolos y profundizando en ellos a lo largo del curso. Cada sesión se
              construye así, con pantalla y sin ella.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Papel antes que pantalla</h3>
              <p className="text-ink-2 leading-relaxed">
                Las sesiones se apoyan en debate en grupo, planificación en pizarra y ejercicios con papel y boli tanto
                como en pantallas. El plan es del alumno antes de que la IA ayude a construirlo.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Instrucciones claras</h3>
              <p className="text-ink-2 leading-relaxed">
                Cada proyecto empieza como instrucciones del alumno: qué pasa, dónde, con qué tono. Describir lo que
                quieres con la precisión suficiente para que una máquina lo construya es lo que los profesionales llaman
                prompt engineering.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">El contexto adecuado</h3>
              <p className="text-ink-2 leading-relaxed">
                Un buen resultado exige dar a la IA los detalles y referencias correctos, y detectar qué le falta. Los
                profesionales lo llaman context engineering.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Seguro no es lo mismo que correcto</h3>
              <p className="text-ink-2 leading-relaxed">
                Los alumnos aprenden pronto que la IA dice cualquier cosa con total seguridad. El hábito que entrenamos:
                evaluar lo que devuelve: ¿está bien, es correcto, es lo que pediste?
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Los alumnos prueban el trabajo de los demás</h3>
              <p className="text-ink-2 leading-relaxed">
                Los compañeros usan los proyectos de otros sin explicaciones y dejan comentarios escritos en pósits.
                Pruebas de usuario reales, a escala infantil.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Explicarlo en voz alta</h3>
              <p className="text-ink-2 leading-relaxed">
                Antes del Demo Day, los alumnos ensayan una presentación corta en parejas: quién soy, qué he hecho, por
                qué. Defender sus decisiones es parte del método.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/blog/creator-kid-drawing.jpg"
                  alt="Una alumna dibujando a mano el plan de su proyecto en una sesión de AI Makers Lab"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">El plan empieza en papel.</figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/blog/creator-drawing-to-ai.jpg"
                  alt="Una casa dibujada a mano por un niño junto a una tablet con la misma idea construida con IA"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">La misma idea, construida con IA.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section
        id="spark"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-ember-deep">La plataforma</p>
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">
              Los alumnos crean en Spark, nuestra propia plataforma de IA para niños
            </h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              Spark es la plataforma que construimos desde cero para programas de IA con niños, y todas las sesiones de
              AI Makers Lab funcionan sobre ella. Los alumnos la usan para crear apps y juegos que funcionan, historias
              y cómics ilustrados, e imágenes, incluso convirtiendo sus dibujos en papel en arte digital.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Diseñada para niños, no adaptada</h3>
              <p className="text-ink-2 leading-relaxed">
                Spark no es un chatbot de adultos con un filtro. Los niños crean en experiencias guiadas y adecuadas a
                su edad: sin registro abierto, sin chat entre niños, y cada cuenta la da de alta el instructor.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">El instructor tiene las llaves</h3>
              <p className="text-ink-2 leading-relaxed">
                El instructor controla cuándo está disponible Spark, ve los proyectos de cada alumno desde su panel y
                aprueba cualquier cosa antes de que se comparta fuera de la clase.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">Privado por defecto, jugable al compartir</h3>
              <p className="text-ink-2 leading-relaxed">
                El trabajo de los alumnos es privado hasta que se comparte. Los proyectos aprobados se publican como una
                copia segura y congelada, en un enlace que familias y colegios pueden abrir y probar.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="safety" className="relative  py-14 md:py-20 px-5 md:px-6 bg-sky-tint text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Seguridad y uso responsable de la IA</h2>
          <p className="text-ink-2 leading-relaxed text-lg mb-6">
            El instructor dirige cada sesión y controla cada herramienta de IA que tocan los alumnos. Lo que añadimos
            sobre las protecciones de Spark es enseñanza: cuándo usar la IA, cuándo no, y cómo verificar lo que produce.
            Los alumnos aprenden a ser críticos, no dependientes. Sin atajos en los deberes. Sin delegar su pensamiento.
            Crear, no consumir.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Grupos pequeños</h4>
              <p className="text-ink-2 leading-relaxed">
                El tamaño del grupo se acuerda con el centro y depende del curso: 2º–3º de Primaria, 4º–6º de Primaria y
                ESO.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Herramientas profesionales, guiadas</h4>
              <p className="text-ink-2 leading-relaxed">
                Cuando un proyecto lo pide, los alumnos usan herramientas profesionales reales con el instructor. Nunca
                chatbots abiertos sin supervisión.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Opciones de idioma</h4>
              <p className="text-ink-2 leading-relaxed">Impartición en inglés, español o bilingüe según el grupo.</p>
            </div>
            <div className="rounded-organic-lg bg-white p-4 shadow-stroke">
              <h4 className="font-display text-lg font-normal text-ink mb-2">Resultados visibles</h4>
              <p className="text-ink-2 leading-relaxed">
                Cada programa termina con proyectos que las familias pueden ver y probar, presentados en Demo Day.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="formats" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">
            Cómo funciona en tu colegio
          </h2>
          <p className="text-ink-3 mb-8 text-center">
            El programa semanal es el corazón de todo. Un currículo de curso completo diseñado para enseñar seis
            habilidades críticas de IA: planificación y descomposición, prompt engineering, context engineering,
            evaluación crítica, iteración y depuración. Cada mes, nuevos temas de proyecto y lecciones las ponen en
            práctica. Los demás formatos se adaptan al calendario del centro.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">
                El programa: club semanal de IA en vuestro centro
              </h3>
              <p className="text-ink-2 leading-relaxed">
                Una extraescolar semanal durante el curso: grupos pequeños por curso, un tema de proyecto nuevo cada mes
                para asentar los conceptos clave y dos Demo Days al año: en invierno y a final de curso. El programa
                normalmente puede organizarse sin coste directo para el colegio. Acordamos con cada centro o empresa de
                extraescolares cómo gestionar las inscripciones, la administración y los cobros.
              </p>
            </div>
            <div className="rounded-organic-lg bg-white p-5 md:p-6 shadow-stroke">
              <h3 className="font-display font-normal text-lg mb-2">También: talleres, jornadas de IA e intensivos</h3>
              <p className="text-ink-2 leading-relaxed">
                Una sesión guiada o jornada temática de IA en vuestro centro, o días de campamento en vacaciones y
                bloques intensivos cortos. Se presupuestan por centro, como primer contacto o como complemento del
                programa semanal.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/ai-kids-club/IMG_7294-hero.webp"
                  alt="Alumnos construyendo proyectos con portátiles en una sesión de AI Makers Lab en grupo pequeño"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">
                Una sesión semanal: grupos pequeños, un instructor.
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-organic-md shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/blog/demo-day-venue-above.jpg"
                  alt="Un alumno presentando en el Demo Day bajo los arcos de piedra de Torre Juana, Alicante"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">
                Demo Day: los alumnos presentan a sus familias.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section
        id="logistics"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-8 text-center">
            Qué ponemos nosotros, qué pones tú
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-organic-lg bg-white p-6 md:p-7 shadow-stroke">
              <h3 className="font-display font-normal text-xl mb-4">AI Makers Lab aporta</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Currículo y planes de sesión
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Un instructor bilingüe de AI Makers Lab, formado en nuestro método, en cada sesión
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Spark, nuestra propia plataforma de IA para niños, además de acceso guiado a herramientas
                  profesionales
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Demo Days, donde los alumnos presentan sus proyectos a las familias
                </li>
              </ul>
            </div>
            <div className="rounded-organic-lg bg-white p-6 md:p-7 shadow-stroke">
              <h3 className="font-display font-normal text-xl mb-4">El colegio aporta</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Un aula con wifi
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Comunicación a las familias sobre el programa
                </li>
                <li className="flex gap-3 text-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  Una persona de contacto para horarios e inscripciones
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section
        id="faq"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Preguntas de los colegios</h2>
          <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿En qué formatos puede funcionar?</span>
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
                  Un club extraescolar semanal en el centro, un taller de introducción o jornada de IA, o un día de
                  campamento / bloque intensivo. Los formatos van desde una sesión única hasta bloques trimestrales y
                  programas de curso completo.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cuánto le cuesta al colegio?</span>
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
                  La extraescolar semanal normalmente puede organizarse sin coste directo para el colegio. Acordamos con
                  cada centro o empresa de extraescolares cómo gestionar las inscripciones, la administración y los
                  cobros. Los talleres y jornadas de IA se presupuestan por separado para cada centro.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Por qué ahora y no dentro de un año o dos?</span>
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
                  Porque dirigir bien la IA es una habilidad, y las habilidades requieren práctica. Los alumnos que
                  empiezan ahora llegarán con años de práctica cuando de verdad cuente.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Para qué edades y cursos es?</span>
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
                  De 2º de Primaria a ESO. Los grupos se organizan por curso (2º–3º, 4º–6º y ESO) para que el reto y el
                  apoyo se adapten a cada edad.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿En qué idioma se imparte?</span>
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
                  En inglés, español o de forma bilingüe, según el grupo. Acordamos el idioma principal con cada colegio
                  para que el formato encaje con sus alumnos y familias.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cómo se supervisa el uso de la IA?</span>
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
                  Todas las sesiones las dirige el instructor. Los alumnos crean en Spark, nuestra plataforma hecha para
                  niños: el instructor controla cuándo está disponible y ve todos los proyectos. Las herramientas
                  profesionales entran con guía cuando el proyecto las necesita. Enseñamos cuándo usar la IA, cuándo no,
                  y cómo verificar lo que produce.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué necesita aportar el colegio?</span>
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
                  Un aula con wifi, comunicación a las familias y una persona de contacto. Nosotros ponemos el
                  currículo, la instrucción, las herramientas y el Demo Day. La logística de dispositivos se acuerda con
                  cada colegio: los portátiles del centro normalmente funcionan si permiten acceso del navegador a las
                  herramientas.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué producen realmente los alumnos?</span>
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
                  Proyectos que funcionan: apps, juegos, cómics, historias. Los alumnos los presentan en Demo Day: demos
                  estilo startup delante de las familias. Mira ejemplos reales en nuestra{' '}
                  <Link
                    to="/es/proyectos"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    página de proyectos
                  </Link>
                  .
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Esto es programación o robótica?</span>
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
                  Ninguna de las dos. La{' '}
                  <Link
                    to="/es/robotica-vs-ia-para-ninos"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    robótica
                  </Link>{' '}
                  enseña a montar kits; las clases de programación enseñan sintaxis. AI Makers Lab enseña a dirigir
                  máquinas con IA: la habilidad base que se aplica a las dos, y a todo lo demás.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cómo empezamos?</span>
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
                  Rellena el{' '}
                  <a
                    href="#school-contact"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    formulario de interés de abajo
                  </a>{' '}
                  con tu colegio y tu rol, y os responderemos para concretar una conversación corta y definir el formato
                  adecuado. ¿Preferís WhatsApp o email? También vale: info@aikidsclub.org.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section id="instructor" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-8 text-center">Quién está detrás</h2>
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
                    Brian fundó AI Makers Lab y creó Spark, la plataforma supervisada en la que crean los alumnos.
                    Aporta más de 15 años en educación y tecnología: como Director de la escuela de Udacity en Nueva
                    York lanzó el primer programa híbrido presencial de su tipo, ha enseñado en NYU, Pratt y La Nave
                    Nodriza en Madrid, y ha construido productos en Etsy, Bumble y Udacity usados por cientos de
                    millones de personas. Diseñó el currículo con el que funciona cada programa de AI Makers Lab, y
                    dirige personalmente los programas actuales de Alicante.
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
                  Brian fundó AI Makers Lab y creó Spark, la plataforma supervisada en la que crean los alumnos. Aporta
                  más de 15 años en educación y tecnología: como Director de la escuela de Udacity en Nueva York lanzó
                  el primer programa híbrido presencial de su tipo, ha enseñado en NYU, Pratt y La Nave Nodriza en
                  Madrid, y ha construido productos en Etsy, Bumble y Udacity usados por cientos de millones de
                  personas. Diseñó el currículo con el que funciona cada programa de AI Makers Lab, y dirige
                  personalmente los programas actuales de Alicante.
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
        </div>
      </section>
      <section
        id="school-contact"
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
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-3 text-paper">
                Llévalo a tu colegio o a tu ciudad
              </h2>
              <p className="text-paper/70 leading-relaxed mb-8">
                Dinos el colegio o la organización y tu cargo, y te escribimos para ver cómo podría ser la colaboración.
              </p>
            </div>
            <div id="b2b-form-slot" className="mx-auto max-w-3xl">
              <B2bForm form="school" lang="es" />
            </div>
            <p className="mt-8 text-sm text-paper/70">
              ¿Preferís escribirnos directamente?{' '}
              <a
                href="https://wa.me/34691855591"
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                WhatsApp
              </a>{' '}
              ·{' '}
              <a
                href="mailto:info@aikidsclub.org?subject=AI%20Kids%20Club%20en%20nuestro%20colegio"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                info@aikidsclub.org
              </a>
            </p>
            <p className="mt-6 text-sm text-paper/70">
              ¿Quieres operar tu propio AI Makers Lab? Mira el{' '}
              <Link
                to="/es/partners"
                className="text-paper/80 underline underline-offset-2 transition-colors hover:text-paper"
              >
                programa para partners
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <DrawnUnderlines
        targets={[
          { host: 'colegios-hero', signature: 'Tus alumnos aprenden a pensar y construir con IA' },
          { host: 'colegios-thinking', signature: 'Enraizado en el pensamiento crítico' },
        ]}
      />
    </main>
  )
}

export default function SchoolsPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
