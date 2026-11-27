import { Link } from 'react-router-dom'

import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'Robotics vs AI for Kids: Which Should You Choose? | AI Makers Lab',
    description:
      'Robotics teaches kids to build robots. AI teaches kids to think, plan, and direct machines — skills that apply to everything. First AI program for kids in Alicante.',
    path: '/robotics-vs-ai-for-kids',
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
            '@type': 'Article',
            headline: 'Robotics vs AI for Kids: Which Should You Choose?',
            author: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            publisher: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            datePublished: '2026-03-01',
            dateModified: '2026-03-01',
            inLanguage: 'en',
            description:
              'Comparison of robotics and AI education for kids. What they learn, what they build, and which better prepares your child for the future.',
            mainEntityOfPage: 'https://aimakerslab.org/robotics-vs-ai-for-kids',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/robotics-vs-ai-for-kids#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What age can kids start learning AI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'From 2nd grade. We group kids by grade band: 2º–3º, 4º–6º, and ESO, so the challenge and support match their age.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do they need to know how to code?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Kids learn to plan, give clear instructions, and evaluate results. Coding is one tool among many, not a prerequisite.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is AI safe for kids?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, with supervision and training. We teach responsible use: when to use AI, when not to, and how to verify what it produces. Kids learn to be critical, not dependent.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can kids do both robotics and AI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, they complement each other. Kids who’ve done robotics adapt quickly because they already like building. And AI skills apply to robotics too.',
                },
              },
              {
                '@type': 'Question',
                name: 'What tools do they use?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Kids use Spark, our own supervised AI platform for creating projects, plus guided access to tools like Claude, ChatGPT, Lovable, image generators, and code editors when they fit the project.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does it cost?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Partner schools set their own prices. Camp and Online Labs prices go out with their dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens when AI tools change?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tools change, skills don’t. Critical thinking, planning, problem solving. Those work with any tool, present or future.',
                },
              },
              {
                '@type': 'Question',
                name: 'Isn’t this just more screen time?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'It’s creating, not consuming. Kids build real projects that work and can be shared at Demo Day. It’s the difference between playing piano and listening to music.',
                },
              },
              {
                '@type': 'Question',
                name: 'When’s the next cohort, and is there a summer option?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Online AI Labs are coming soon. For summer, camps come back in 2027; dates and price go out before the season.',
                },
              },
            ],
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: 'Robotics vs AI for Kids: Which Should You Choose?',
            author: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            publisher: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            datePublished: '2026-03-01',
            dateModified: '2026-03-01',
            inLanguage: 'en',
            description:
              'Comparison of robotics and AI education for kids. What they learn, what they build, and which better prepares your child for the future.',
            mainEntityOfPage: 'https://aimakerslab.org/robotics-vs-ai-for-kids',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/robotics-vs-ai-for-kids#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What age can kids start learning AI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'From 2nd grade. We group kids by grade band: 2º–3º, 4º–6º, and ESO, so the challenge and support match their age.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do they need to know how to code?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Kids learn to plan, give clear instructions, and evaluate results. Coding is one tool among many, not a prerequisite.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is AI safe for kids?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, with supervision and training. We teach responsible use: when to use AI, when not to, and how to verify what it produces. Kids learn to be critical, not dependent.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can kids do both robotics and AI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, they complement each other. Kids who’ve done robotics adapt quickly because they already like building. And AI skills apply to robotics too.',
                },
              },
              {
                '@type': 'Question',
                name: 'What tools do they use?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Kids use Spark, our own supervised AI platform for creating projects, plus guided access to tools like Claude, ChatGPT, Lovable, image generators, and code editors when they fit the project.',
                },
              },
              {
                '@type': 'Question',
                name: 'How much does it cost?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Partner schools set their own prices. Camp and Online Labs prices go out with their dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens when AI tools change?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tools change, skills don’t. Critical thinking, planning, problem solving. Those work with any tool, present or future.',
                },
              },
              {
                '@type': 'Question',
                name: 'Isn’t this just more screen time?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'It’s creating, not consuming. Kids build real projects that work and can be shared at Demo Day. It’s the difference between playing piano and listening to music.',
                },
              },
              {
                '@type': 'Question',
                name: 'When’s the next cohort, and is there a summer option?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Online AI Labs are coming soon. For summer, camps come back in 2027; dates and price go out before the season.',
                },
              },
            ],
          },
        ],
      },
    ],
  },
  es: {
    title: 'Robótica vs IA para Niños: ¿Cuál Elegir? | AI Makers Lab Alicante',
    description:
      'Robótica enseña a montar robots. IA enseña a pensar, planificar y dirigir máquinas — habilidades que aplican a todo. Primer programa de IA para niños en Alicante.',
    path: '/es/robotica-vs-ia-para-ninos',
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
            '@type': 'Article',
            headline: 'Robótica vs IA para Niños: ¿Cuál Elegir?',
            author: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            publisher: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            datePublished: '2026-03-01',
            dateModified: '2026-03-01',
            inLanguage: 'es',
            description:
              'Comparativa entre robótica e inteligencia artificial para niños. Qué aprenden, qué construyen, cuánto cuesta y cuál prepara mejor a tu hijo para el futuro.',
            mainEntityOfPage: 'https://aimakerslab.org/es/robotica-vs-ia-para-ninos',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/es/robotica-vs-ia-para-ninos#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: '¿A qué edad pueden empezar con IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Desde 2º de Primaria. Organizamos los grupos por curso: 2º–3º, 4º–6º y ESO, para que el reto y el apoyo se adapten a la edad.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Necesitan saber programar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Los niños aprenden a planificar, dar instrucciones claras y evaluar resultados. Programar es una herramienta más, no un requisito.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Es la IA segura para niños?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí, con supervisión y formación. Enseñamos uso responsable: cuándo usar IA, cuándo no, y cómo verificar lo que produce. Los niños aprenden a ser críticos, no dependientes.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Pueden hacer robótica e IA a la vez?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí, se complementan. Los niños que han hecho robótica suelen adaptarse rápido porque ya les gusta construir. Y las habilidades de IA se aplican a la robótica también.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué herramientas usan?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los niños usan Spark, nuestra propia plataforma supervisada de IA para crear proyectos, además de acceso guiado a herramientas como Claude, ChatGPT, Lovable, generadores de imágenes y editores de código cuando encajan con el proyecto.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuánto cuesta?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Cada colegio colaborador fija su precio. Los precios de los campamentos y de los Labs online salen con sus fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué pasa cuando cambian las herramientas de IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Las herramientas cambian, las habilidades no. Pensamiento crítico, planificación, resolución de problemas. Eso funciona con cualquier herramienta, presente o futura.',
                },
              },
              {
                '@type': 'Question',
                name: '¿No es solo más tiempo de pantalla?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Es crear, no consumir. Los niños construyen proyectos reales que funcionan y se pueden compartir en Demo Day. Es la diferencia entre tocar el piano y escuchar música.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuándo empieza el próximo grupo, y hay opción de verano?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los Labs de IA online llegan pronto. En verano, los campamentos vuelven en 2027; las fechas y el precio salen antes de la temporada.',
                },
              },
            ],
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: 'Robótica vs IA para Niños: ¿Cuál Elegir?',
            author: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            publisher: { '@type': 'Organization', name: 'AI Makers Lab', url: 'https://aimakerslab.org' },
            datePublished: '2026-03-01',
            dateModified: '2026-03-01',
            inLanguage: 'es',
            description:
              'Comparativa entre robótica e inteligencia artificial para niños. Qué aprenden, qué construyen, cuánto cuesta y cuál prepara mejor a tu hijo para el futuro.',
            mainEntityOfPage: 'https://aimakerslab.org/es/robotica-vs-ia-para-ninos',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/es/robotica-vs-ia-para-ninos#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: '¿A qué edad pueden empezar con IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Desde 2º de Primaria. Organizamos los grupos por curso: 2º–3º, 4º–6º y ESO, para que el reto y el apoyo se adapten a la edad.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Necesitan saber programar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Los niños aprenden a planificar, dar instrucciones claras y evaluar resultados. Programar es una herramienta más, no un requisito.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Es la IA segura para niños?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí, con supervisión y formación. Enseñamos uso responsable: cuándo usar IA, cuándo no, y cómo verificar lo que produce. Los niños aprenden a ser críticos, no dependientes.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Pueden hacer robótica e IA a la vez?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sí, se complementan. Los niños que han hecho robótica suelen adaptarse rápido porque ya les gusta construir. Y las habilidades de IA se aplican a la robótica también.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué herramientas usan?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los niños usan Spark, nuestra propia plataforma supervisada de IA para crear proyectos, además de acceso guiado a herramientas como Claude, ChatGPT, Lovable, generadores de imágenes y editores de código cuando encajan con el proyecto.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuánto cuesta?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Cada colegio colaborador fija su precio. Los precios de los campamentos y de los Labs online salen con sus fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué pasa cuando cambian las herramientas de IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Las herramientas cambian, las habilidades no. Pensamiento crítico, planificación, resolución de problemas. Eso funciona con cualquier herramienta, presente o futura.',
                },
              },
              {
                '@type': 'Question',
                name: '¿No es solo más tiempo de pantalla?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Es crear, no consumir. Los niños construyen proyectos reales que funcionan y se pueden compartir en Demo Day. Es la diferencia entre tocar el piano y escuchar música.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuándo empieza el próximo grupo, y hay opción de verano?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los Labs de IA online llegan pronto. En verano, los campamentos vuelven en 2027; las fechas y el precio salen antes de la temporada.',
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
      <section className="mt-[var(--header-h)] px-6 pt-12 pb-12 bg-paper">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-3">
            Robotics vs AI for Kids:
            <br className="hidden md:block" /> Which Should You Choose?
          </h1>
          <p className="mb-8 text-sm text-ink-3">Online Labs coming soon · Camps return in 2027</p>
          <div className="rounded-organic-lg bg-butter p-6 shadow-stroke md:p-8">
            <p className="mb-2 font-display text-2xl font-normal text-ink">The short answer</p>
            <p className="text-ink-2 leading-relaxed text-base md:text-lg">
              Robotics teaches kids to assemble and program robots. AI teaches kids to give instructions to machines and
              turn ideas into real products. Both are valuable, but AI is the foundation: a child who learns to work
              with AI can apply it to robots, apps, design.
            </p>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Quick comparison</h2>
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full border-collapse overflow-hidden text-sm md:text-base">
              <caption className="sr-only">Quick comparison</caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="text-left p-4 font-semibold text-ink-3 bg-linen border-b border-ink/15 w-1/4"
                  />
                  <th
                    scope="col"
                    className="text-left p-4 font-semibold text-ink-2 bg-linen border-b border-ink/15 w-[37.5%]"
                  >
                    Robotics
                  </th>
                  <th
                    scope="col"
                    className="text-left p-4 font-bold text-ink bg-butter border-b border-ink/15 w-[37.5%]"
                  >
                    AI Makers Lab
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    What kids build
                  </th>
                  <td className="p-4 text-ink-3 bg-white">Robots from kits</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Real projects that work</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    What they learn
                  </th>
                  <td className="p-4 text-ink-3 bg-white">Assemble and program hardware</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Plan and direct machines</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    What they take home
                  </th>
                  <td className="p-4 text-ink-3 bg-white">The experience</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Their own products</td>
                </tr>
                <tr className="">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    Applies to
                  </th>
                  <td className="p-4 text-ink-3 bg-white">Engineering</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Any field</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2">What kids build at AI Makers Lab</h2>
          <p className="mb-8 text-ink-3">Pilot camp. Zero prior experience. 5 sessions.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/projects/pixel-palace"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/palace-background-card.webp"
                alt="Pixel Palace"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="mb-1 font-display text-xl font-normal">Pixel Palace</h3>
                <p className="text-paper/90 text-sm mb-1">A retro arcade with 6 games</p>
                <p className="text-paper/70 text-xs">Built by 6th graders</p>
              </div>
            </Link>
            <Link
              to="/projects/shadowlight"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/shadowlight-cover-card.webp"
                alt="ShadowLight"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="mb-1 font-display text-xl font-normal">ShadowLight</h3>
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
                alt="Halloween House"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="mb-1 font-display text-xl font-normal">Halloween House</h3>
                <p className="text-paper/90 text-sm mb-1">A 7-chapter mystery novel</p>
                <p className="text-paper/70 text-xs">Built by 4th and 5th graders</p>
              </div>
            </Link>
          </div>
          <p className="mt-6 text-center text-sm text-ink-3">None of them knew how to code before they started.</p>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
            >
              Sign up
            </a>
            <p className="mt-3 text-sm font-medium text-ink-3">Online Labs coming soon · Camps return in 2027</p>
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
      <section className="relative  py-10 px-5 md:px-6 bg-plum-deep text-paper  text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xl md:text-2xl font-bold text-paper leading-snug">
            AI doesn’t replace robotics. It includes it.
          </p>
          <p className="mt-3 text-base md:text-lg text-paper/70">
            A child who learns to direct machines can direct any machine, including robots.
          </p>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  border-b border-ink/15">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-8">Why AI is the foundation</h2>
          <div>
            <h3 className="font-display font-normal text-xl mb-2">A head start that begins now</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Every professional is learning to use AI right now. Your child can start earlier and learn it well: as a
              tool, not a shortcut.
            </p>
          </div>
          <div>
            <h3 className="font-display font-normal text-xl mb-2">The skill that applies to everything</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Your child will learn to use AI the way you use the internet. Building a robot is one specific
              application. Working with AI is the skill underneath: directing machines to solve problems. A child with
              that foundation can apply it to robotics, design, science. The reverse doesn’t work the same way.
            </p>
          </div>
          <div>
            <h3 className="font-display font-normal text-xl mb-2">What they learn in practice</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Kids learn to define a project, break it into steps, give precise instructions, and judge whether the
              result is good. That’s what a professional does at a tech company. No school teaches it today.
            </p>
          </div>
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
                  15+ years in education and technology. Built products at Etsy, Bumble, and Udacity used by hundreds of
                  millions of people. Kids learn real planning, testing, and product thinking using Spark and carefully
                  guided AI tools.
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
                15+ years in education and technology. Built products at Etsy, Bumble, and Udacity used by hundreds of
                millions of people. Kids learn real planning, testing, and product thinking using Spark and carefully
                guided AI tools.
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
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Frequently asked questions</h2>
          <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What age can kids start learning AI?</span>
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
                  From 2nd grade. We group kids by grade band: 2º–3º, 4º–6º, and ESO, so the challenge and support match
                  their age.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Do they need to know how to code?</span>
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
                  No. Kids learn to plan, give clear instructions, and evaluate results. Coding is one tool among many,
                  not a prerequisite.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Is AI safe for kids?</span>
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
                  Yes, with supervision and training. We teach responsible use: when to use AI, when not to, and how to
                  verify what it produces. Kids learn to be critical, not dependent.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Can kids do both robotics and AI?</span>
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
                  Yes, they complement each other. Kids who’ve done robotics adapt quickly because they already like
                  building. And AI skills apply to robotics too.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What tools do they use?</span>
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
                  Kids use Spark, our own supervised AI platform for creating projects, plus guided access to tools like
                  Claude, ChatGPT, Lovable, image generators, and code editors when they fit the project.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">How much does it cost?</span>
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
                    to="/schools"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Partner schools
                  </Link>{' '}
                  set their own prices. Camp and Online Labs prices go out with their dates.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What happens when AI tools change?</span>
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
                  Tools change, skills don’t. Critical thinking, planning, problem solving. Those work with any tool,
                  present or future.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Isn’t this just more screen time?</span>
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
                  It’s creating, not consuming. Kids build real projects that work and can be shared at{' '}
                  <Link
                    to="/blog/demo-day-builder-showcase"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Demo Day
                  </Link>
                  . It’s the difference between playing piano and listening to music.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">When’s the next cohort, and is there a summer option?</span>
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
                  Online AI Labs are coming soon. For summer,{' '}
                  <Link
                    to="/ai-summer-camp-alicante"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    camps
                  </Link>{' '}
                  come back in 2027; dates and price go out before the season.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  )
}

function Es() {
  return (
    <main>
      <section className="mt-[var(--header-h)] px-6 pt-12 pb-12 bg-paper">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl mb-3">
            Robótica vs IA para Niños:
            <br className="hidden md:block" /> ¿Cuál Elegir?
          </h1>
          <p className="mb-8 text-sm text-ink-3">Labs online, próximamente · Los campamentos vuelven en 2027</p>
          <div className="rounded-organic-lg bg-butter p-6 shadow-stroke md:p-8">
            <p className="mb-2 font-display text-2xl font-normal text-ink">En resumen</p>
            <p className="text-ink-2 leading-relaxed text-base md:text-lg">
              La robótica enseña a montar y programar robots. La IA enseña a dar instrucciones a máquinas y convertir
              ideas en productos reales. Las dos son valiosas, pero la IA es la base: quien sabe trabajar con IA puede
              aplicarlo a robots, apps, diseño.
            </p>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink border-y border-ink/15 ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Comparativa rápida</h2>
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full border-collapse overflow-hidden text-sm md:text-base">
              <caption className="sr-only">Comparativa rápida</caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="text-left p-4 font-semibold text-ink-3 bg-linen border-b border-ink/15 w-1/4"
                  />
                  <th
                    scope="col"
                    className="text-left p-4 font-semibold text-ink-2 bg-linen border-b border-ink/15 w-[37.5%]"
                  >
                    Robótica
                  </th>
                  <th
                    scope="col"
                    className="text-left p-4 font-bold text-ink bg-butter border-b border-ink/15 w-[37.5%]"
                  >
                    AI Makers Lab
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    Qué construyen
                  </th>
                  <td className="p-4 text-ink-3 bg-white">Robots con kits</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Proyectos reales que funcionan</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    Qué aprenden
                  </th>
                  <td className="p-4 text-ink-3 bg-white">Ensamblar y programar hardware</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Planificar y dirigir máquinas</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    Qué se llevan a casa
                  </th>
                  <td className="p-4 text-ink-3 bg-white">La experiencia</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Productos propios</td>
                </tr>
                <tr className="">
                  <th scope="row" className="p-4 font-medium text-ink-2 bg-linen text-left">
                    Se aplica a
                  </th>
                  <td className="p-4 text-ink-3 bg-white">Ingeniería</td>
                  <td className="p-4 text-ink bg-butter/50 font-semibold">Cualquier campo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2">Qué construyen en AI Makers Lab</h2>
          <p className="mb-8 text-ink-3">Campamento piloto. Cero experiencia previa. 5 sesiones.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/es/proyectos/pixel-palace"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/palace-background-card.webp"
                alt="Pixel Palace"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="mb-1 font-display text-xl font-normal">Pixel Palace</h3>
                <p className="text-paper/90 text-sm mb-1">Un arcade retro con 6 juegos</p>
                <p className="text-paper/70 text-xs">Alumnos de 6º de Primaria</p>
              </div>
            </Link>
            <Link
              to="/es/proyectos/shadowlight"
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
            >
              <img
                src="/mini-camp/optimized/shadowlight-cover-card.webp"
                alt="ShadowLight"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="mb-1 font-display text-xl font-normal">ShadowLight</h3>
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
                alt="Halloween House"
                className="object-cover h-full w-full"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
                <h3 className="mb-1 font-display text-xl font-normal">Halloween House</h3>
                <p className="text-paper/90 text-sm mb-1">Una novela de misterio de 7 capítulos</p>
                <p className="text-paper/70 text-xs">Alumnos de 4º y 5º de Primaria</p>
              </div>
            </Link>
          </div>
          <p className="mt-6 text-center text-sm text-ink-3">Ninguno sabía programar antes de empezar.</p>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
            >
              Apúntate
            </a>
            <p className="mt-3 text-sm font-medium text-ink-3">
              Labs online, próximamente · Los campamentos vuelven en 2027
            </p>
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
      <section className="relative  py-10 px-5 md:px-6 bg-plum-deep text-paper  text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xl md:text-2xl font-bold text-paper leading-snug">
            La IA no reemplaza a la robótica. La incluye.
          </p>
          <p className="mt-3 text-base md:text-lg text-paper/70">
            Quien aprende a dirigir máquinas puede dirigir cualquier máquina, incluidos los robots.
          </p>
        </div>
      </section>
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  border-b border-ink/15">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-8">Por qué la IA es la base</h2>
          <div>
            <h3 className="font-display font-normal text-xl mb-2">Una ventaja que empieza ahora</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Todos los profesionales están aprendiendo a usar IA ahora mismo. Tu hijo puede empezar antes y aprenderla
              bien: como herramienta, no como atajo.
            </p>
          </div>
          <div>
            <h3 className="font-display font-normal text-xl mb-2">La habilidad que se aplica a todo</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Tu hijo aprenderá a usar la IA como tú usas internet. Dirigir máquinas para resolver problemas. Un niño
              con esa base puede aplicarla a diseño, a ciencia, a ingeniería.
            </p>
          </div>
          <div>
            <h3 className="font-display font-normal text-xl mb-2">Lo que aprenden en la práctica</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Los niños aprenden a definir un proyecto, dividirlo en pasos, dar instrucciones precisas y evaluar si el
              resultado es bueno. Es lo mismo que hace un profesional en una empresa de tecnología. Ningún colegio lo
              enseña hoy.
            </p>
          </div>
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
                  15+ años en educación y tecnología. Ha construido productos en Etsy, Bumble y Udacity usados por
                  cientos de millones de personas. Los niños aprenden planificación, pruebas y pensamiento de producto
                  usando Spark y herramientas de IA guiadas.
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
                15+ años en educación y tecnología. Ha construido productos en Etsy, Bumble y Udacity usados por cientos
                de millones de personas. Los niños aprenden planificación, pruebas y pensamiento de producto usando
                Spark y herramientas de IA guiadas.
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
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Preguntas frecuentes</h2>
          <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿A qué edad pueden empezar con IA?</span>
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
                  Desde 2º de Primaria. Organizamos los grupos por curso: 2º–3º, 4º–6º y ESO, para que el reto y el
                  apoyo se adapten a la edad.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Necesitan saber programar?</span>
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
                  No. Los niños aprenden a planificar, dar instrucciones claras y evaluar resultados. Programar es una
                  herramienta más, no un requisito.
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
                  Sí, con supervisión y formación. Enseñamos uso responsable: cuándo usar IA, cuándo no, y cómo
                  verificar lo que produce. Los niños aprenden a ser críticos, no dependientes.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Pueden hacer robótica e IA a la vez?</span>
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
                  Sí, se complementan. Los niños que han hecho robótica suelen adaptarse rápido porque ya les gusta
                  construir. Y las habilidades de IA se aplican a la robótica también.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué herramientas usan?</span>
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
                  Los niños usan Spark, nuestra propia plataforma supervisada de IA para crear proyectos, además de
                  acceso guiado a herramientas como Claude, ChatGPT, Lovable, generadores de imágenes y editores de
                  código cuando encajan con el proyecto.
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
                  Cada{' '}
                  <Link
                    to="/es/colegios"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    colegio colaborador
                  </Link>{' '}
                  fija su precio. Los precios de los campamentos y de los Labs online salen con sus fechas.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué pasa cuando cambian las herramientas de IA?</span>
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
                  Las herramientas cambian, las habilidades no. Pensamiento crítico, planificación, resolución de
                  problemas. Eso funciona con cualquier herramienta, presente o futura.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿No es solo más tiempo de pantalla?</span>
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
                  Es crear, no consumir. Los niños construyen proyectos reales que funcionan y se pueden compartir en{' '}
                  <Link
                    to="/es/blog/demo-day-constructores"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Demo Day
                  </Link>
                  . Es la diferencia entre tocar el piano y escuchar música.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cuándo empieza el próximo grupo, y hay opción de verano?</span>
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
                  Los Labs de IA online llegan pronto. En verano, los{' '}
                  <Link
                    to="/es/campamento-ia-alicante"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    campamentos
                  </Link>{' '}
                  vuelven en 2027; las fechas y el precio salen antes de la temporada.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function RoboticsPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
