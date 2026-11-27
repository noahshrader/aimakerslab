import { Link } from 'react-router-dom'

import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'AI Summer Camp for Kids · Summer 2027 · Alicante | AI Makers Lab',
    description:
      'A one-week AI summer camp for kids in Alicante, back in summer 2027. Kids build real apps, games and stories with AI and present them on Demo Day. Sign up and we email you when the dates go out.',
    path: '/ai-summer-camp-alicante',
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
            '@type': 'Course',
            '@id': 'https://aimakerslab.org/ai-summer-camp-alicante#course',
            name: 'AI Summer Camp for Kids — Alicante',
            description:
              'A one-week AI building camp for kids in Alicante, returning in summer 2027. Students learn to use real AI tools, plan a project, give the machine the context it needs, and finish the week with a working app, game or story, presented on Demo Day.',
            provider: { '@type': 'Organization', name: 'AI Makers Lab', sameAs: 'https://aimakerslab.org' },
            inLanguage: 'en',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/ai-summer-camp-alicante#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What ages is this camp for, and do kids need experience?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "July 2026 was a mixed group of 8- to 12-year-olds, and the 2027 ages go out with the dates. No experience needed either way. We get kids from total beginners to ones already tinkering with AI — the work adapts to each kid's level, and the instructor makes sure nobody's lost and nobody's bored.",
                },
              },
              {
                '@type': 'Question',
                name: 'What will my kid actually do all day?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Build real projects with AI. Mornings alternate between short instruction, guided project work, snack, supervised breaks, and time to test and share what they made. Full rhythm in "A day at camp" above.',
                },
              },
              {
                '@type': 'Question',
                name: 'Food, snacks, and breaks?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "July 2026 ran 9:30–13:30, so lunch wasn't included: kids brought a snack and a water bottle, and we took a mid-morning break together with outdoor and pool time. The 2027 timetable goes out with the dates.",
                },
              },
              {
                '@type': 'Question',
                name: 'Where does camp take place?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'In Alicante. July 2026 was at Universidad de Alicante, MiCampus — C/ Alicante 107, 03690 Sant Vicent del Raspeig. We confirm the 2027 venue when the dates go out.',
                },
              },
              {
                '@type': 'Question',
                name: 'What does my kid need to bring?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "A laptop, a snack, and a water bottle. We'll connect with you before camp to make sure the laptop can run the tools we use. School laptops usually work fine.",
                },
              },
              {
                '@type': 'Question',
                name: 'What if my kid has never used a laptop or AI before?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Perfectly fine. We start from the basics. Our pilot camp had 7-year-olds who'd barely used a computer and still shipped real projects by the end.",
                },
              },
              {
                '@type': 'Question',
                name: 'What language is camp taught in?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'July 2026 ran in English with Spanish support throughout, and the instructor is bilingual — it works for Spanish-native kids and for international families on holiday who prefer English. We confirm the 2027 language with the dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens on Demo Day?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Kids present what they built to their families — startup-style demos, real audience. Demo Day isn't an extra; kids prepare for it all week.",
                },
              },
              {
                '@type': 'Question',
                name: 'How is this different from a robotics or coding camp?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Robotics camps teach kids to assemble kits. Coding camps teach syntax. AI Makers Lab teaches kids to direct machines with AI — which is what you actually do at a tech company today. All three have value, but AI is the underlying skill that applies everywhere, including robotics.',
                },
              },
              {
                '@type': 'Question',
                name: "How much does it cost and what's included?",
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'July 2026 was €250 for the week: 20 hours of instruction with AI tools, all materials, and Demo Day. The 2027 price goes out with the dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens after camp is over?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Kids keep everything they build. Families who want to keep going can join our Online AI Labs, coming soon, or ask their school about bringing AI Makers Lab in.',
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
            '@type': 'Course',
            '@id': 'https://aimakerslab.org/ai-summer-camp-alicante#course',
            name: 'AI Summer Camp for Kids — Alicante',
            description:
              'A one-week AI building camp for kids in Alicante, returning in summer 2027. Students learn to use real AI tools, plan a project, give the machine the context it needs, and finish the week with a working app, game or story, presented on Demo Day.',
            provider: { '@type': 'Organization', name: 'AI Makers Lab', sameAs: 'https://aimakerslab.org' },
            inLanguage: 'en',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/ai-summer-camp-alicante#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What ages is this camp for, and do kids need experience?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "July 2026 was a mixed group of 8- to 12-year-olds, and the 2027 ages go out with the dates. No experience needed either way. We get kids from total beginners to ones already tinkering with AI — the work adapts to each kid's level, and the instructor makes sure nobody's lost and nobody's bored.",
                },
              },
              {
                '@type': 'Question',
                name: 'What will my kid actually do all day?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Build real projects with AI. Mornings alternate between short instruction, guided project work, snack, supervised breaks, and time to test and share what they made. Full rhythm in "A day at camp" above.',
                },
              },
              {
                '@type': 'Question',
                name: 'Food, snacks, and breaks?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "July 2026 ran 9:30–13:30, so lunch wasn't included: kids brought a snack and a water bottle, and we took a mid-morning break together with outdoor and pool time. The 2027 timetable goes out with the dates.",
                },
              },
              {
                '@type': 'Question',
                name: 'Where does camp take place?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'In Alicante. July 2026 was at Universidad de Alicante, MiCampus — C/ Alicante 107, 03690 Sant Vicent del Raspeig. We confirm the 2027 venue when the dates go out.',
                },
              },
              {
                '@type': 'Question',
                name: 'What does my kid need to bring?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "A laptop, a snack, and a water bottle. We'll connect with you before camp to make sure the laptop can run the tools we use. School laptops usually work fine.",
                },
              },
              {
                '@type': 'Question',
                name: 'What if my kid has never used a laptop or AI before?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Perfectly fine. We start from the basics. Our pilot camp had 7-year-olds who'd barely used a computer and still shipped real projects by the end.",
                },
              },
              {
                '@type': 'Question',
                name: 'What language is camp taught in?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'July 2026 ran in English with Spanish support throughout, and the instructor is bilingual — it works for Spanish-native kids and for international families on holiday who prefer English. We confirm the 2027 language with the dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens on Demo Day?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Kids present what they built to their families — startup-style demos, real audience. Demo Day isn't an extra; kids prepare for it all week.",
                },
              },
              {
                '@type': 'Question',
                name: 'How is this different from a robotics or coding camp?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Robotics camps teach kids to assemble kits. Coding camps teach syntax. AI Makers Lab teaches kids to direct machines with AI — which is what you actually do at a tech company today. All three have value, but AI is the underlying skill that applies everywhere, including robotics.',
                },
              },
              {
                '@type': 'Question',
                name: "How much does it cost and what's included?",
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'July 2026 was €250 for the week: 20 hours of instruction with AI tools, all materials, and Demo Day. The 2027 price goes out with the dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens after camp is over?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Kids keep everything they build. Families who want to keep going can join our Online AI Labs, coming soon, or ask their school about bringing AI Makers Lab in.',
                },
              },
            ],
          },
        ],
      },
    ],
  },
  es: {
    title: 'Campamento de IA para Niños · Verano de 2027 · Alicante | AI Makers Lab',
    description:
      'Campamento de IA de una semana para niños en Alicante, de vuelta en verano de 2027. Crean apps, juegos e historias reales con IA y los presentan en Demo Day. Apúntate y te avisamos cuando salgan las fechas.',
    path: '/es/campamento-ia-alicante',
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
            '@id': 'https://aimakerslab.org/es/campamento-ia-alicante#course',
            name: 'Campamento de IA para Niños — Alicante',
            description:
              'Campamento intensivo de una semana para que los niños creen con IA en Alicante, de vuelta en verano de 2027. Los alumnos aprenden a usar herramientas reales de IA, planificar un proyecto, dar contexto e iterar, y a terminar la semana con una app, un juego o una historia que funciona, y a presentarla en Demo Day.',
            provider: { '@type': 'Organization', name: 'AI Makers Lab', sameAs: 'https://aimakerslab.org' },
            inLanguage: 'es',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/es/campamento-ia-alicante#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: '¿Para qué edades es el campamento y necesitan experiencia?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fue un grupo mixto de 8 a 12 años, y las edades de 2027 salen con las fechas. En cualquier caso, sin experiencia previa: aceptamos desde principiantes totales hasta niños que ya trastean con la IA — el trabajo se adapta al nivel de cada uno, y el instructor se asegura de que nadie se pierda y nadie se aburra.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué hará mi hijo durante el día?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Construir proyectos reales con IA. Las mañanas alternan entre instrucciones cortas, trabajo guiado en proyectos, snack, pausas supervisadas y tiempo para probar y compartir lo creado. Es un campus de verano práctico: los niños aprenden haciendo, no escuchando teoría todo el día.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Comida, snacks y pausas?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fue de 9:30 a 13:30, así que no incluía comida: los niños traían su snack y su botella de agua, y hacíamos una pausa juntos a media mañana, con tiempo al aire libre y piscina. El horario de 2027 sale con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Dónde se realiza el campamento?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En Alicante. En julio de 2026 fue en Universidad de Alicante, MiCampus — C/ Alicante 107, 03690 Sant Vicent del Raspeig. La sede de 2027 se confirma junto con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué necesita traer mi hijo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Un portátil que funcione, un snack y una botella de agua. Nos conectaremos antes del campamento para asegurarnos de que su portátil puede ejecutar las herramientas que usamos. Los portátiles del cole normalmente funcionan si permiten acceso del navegador a las herramientas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Y si mi hijo nunca ha usado un portátil o IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sin problema. Empezamos desde lo básico. En nuestro campamento piloto tuvimos niños de 7 años que apenas habían usado un ordenador y aun así terminaron la semana con proyectos reales.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué idioma se enseña?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fue en inglés, con soporte en español durante toda la semana, y el instructor es bilingüe: funciona tanto para niños hispanohablantes como para familias internacionales de visita que prefieren inglés. El idioma de 2027 se confirma junto con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué ocurre el Demo Day?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los niños presentan lo que han creado a sus familias — demos estilo startup, público real. No es un extra al final de la semana; los niños se preparan para Demo Day durante toda la semana.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué se diferencia de un campamento de robótica o programación?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los campamentos de robótica enseñan a montar kits. Los de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas con IA — que es lo que realmente se hace en una empresa tecnológica hoy. Los tres tienen valor, pero la IA es la habilidad base que se aplica a todo lo demás, incluida la robótica.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuánto cuesta y qué incluye?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fueron 250€ por la semana: 20 horas de clase con herramientas reales de IA, todo el material y Demo Day. El precio de 2027 sale con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué pasa después del campamento?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los niños se quedan con todo lo que construyen. Las familias que quieran continuar pueden unirse a nuestros Labs de IA online, que llegan pronto, o proponer AI Makers Lab en su colegio.',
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
            '@type': 'Course',
            '@id': 'https://aimakerslab.org/es/campamento-ia-alicante#course',
            name: 'Campamento de IA para Niños — Alicante',
            description:
              'Campamento intensivo de una semana para que los niños creen con IA en Alicante, de vuelta en verano de 2027. Los alumnos aprenden a usar herramientas reales de IA, planificar un proyecto, dar contexto e iterar, y a terminar la semana con una app, un juego o una historia que funciona, y a presentarla en Demo Day.',
            provider: { '@type': 'Organization', name: 'AI Makers Lab', sameAs: 'https://aimakerslab.org' },
            inLanguage: 'es',
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://aimakerslab.org/es/campamento-ia-alicante#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: '¿Para qué edades es el campamento y necesitan experiencia?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fue un grupo mixto de 8 a 12 años, y las edades de 2027 salen con las fechas. En cualquier caso, sin experiencia previa: aceptamos desde principiantes totales hasta niños que ya trastean con la IA — el trabajo se adapta al nivel de cada uno, y el instructor se asegura de que nadie se pierda y nadie se aburra.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué hará mi hijo durante el día?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Construir proyectos reales con IA. Las mañanas alternan entre instrucciones cortas, trabajo guiado en proyectos, snack, pausas supervisadas y tiempo para probar y compartir lo creado. Es un campus de verano práctico: los niños aprenden haciendo, no escuchando teoría todo el día.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Comida, snacks y pausas?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fue de 9:30 a 13:30, así que no incluía comida: los niños traían su snack y su botella de agua, y hacíamos una pausa juntos a media mañana, con tiempo al aire libre y piscina. El horario de 2027 sale con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Dónde se realiza el campamento?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En Alicante. En julio de 2026 fue en Universidad de Alicante, MiCampus — C/ Alicante 107, 03690 Sant Vicent del Raspeig. La sede de 2027 se confirma junto con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué necesita traer mi hijo?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Un portátil que funcione, un snack y una botella de agua. Nos conectaremos antes del campamento para asegurarnos de que su portátil puede ejecutar las herramientas que usamos. Los portátiles del cole normalmente funcionan si permiten acceso del navegador a las herramientas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Y si mi hijo nunca ha usado un portátil o IA?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sin problema. Empezamos desde lo básico. En nuestro campamento piloto tuvimos niños de 7 años que apenas habían usado un ordenador y aun así terminaron la semana con proyectos reales.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué idioma se enseña?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fue en inglés, con soporte en español durante toda la semana, y el instructor es bilingüe: funciona tanto para niños hispanohablantes como para familias internacionales de visita que prefieren inglés. El idioma de 2027 se confirma junto con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué ocurre el Demo Day?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los niños presentan lo que han creado a sus familias — demos estilo startup, público real. No es un extra al final de la semana; los niños se preparan para Demo Day durante toda la semana.',
                },
              },
              {
                '@type': 'Question',
                name: '¿En qué se diferencia de un campamento de robótica o programación?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los campamentos de robótica enseñan a montar kits. Los de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas con IA — que es lo que realmente se hace en una empresa tecnológica hoy. Los tres tienen valor, pero la IA es la habilidad base que se aplica a todo lo demás, incluida la robótica.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Cuánto cuesta y qué incluye?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'En julio de 2026 fueron 250€ por la semana: 20 horas de clase con herramientas reales de IA, todo el material y Demo Day. El precio de 2027 sale con las fechas.',
                },
              },
              {
                '@type': 'Question',
                name: '¿Qué pasa después del campamento?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Los niños se quedan con todo lo que construyen. Las familias que quieran continuar pueden unirse a nuestros Labs de IA online, que llegan pronto, o proponer AI Makers Lab en su colegio.',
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
      <section className="relative mt-[var(--header-h)] flex min-h-[calc(100svh-var(--header-h))] items-center overflow-hidden">
        <img
          src="/ai-kids-club/IMG_7294-hero.webp"
          alt="Kids building with AI at AI Makers Lab"
          className="object-cover h-full w-full"
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectPosition: '50% 40%' }}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep/85 via-plum-deep/70 to-plum-deep/50" />
        <div className="relative z-10 w-full px-4 py-8 md:px-6 md:py-12">
          <div className="mx-auto max-w-6xl">
            <div className="w-full rounded-organic-lg bg-plum-deep/80 px-5 py-6 shadow-[inset_0_0_0_2px_rgba(253,246,227,0.28)] backdrop-blur-sm md:max-w-xl md:px-8 md:py-8">
              <h1 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight text-paper">
                AI Summer Camp
                <br className="hidden md:block" /> in Alicante
              </h1>
              <p className="mb-2 text-lg font-bold leading-snug text-paper md:text-xl">
                The summer camp is back in 2027.
              </p>
              <p className="mb-5 max-w-lg text-sm leading-relaxed text-paper/75 md:mb-6 md:text-base">
                Dates and price go out before the season. Leave us your details and we email you the moment they do.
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
                      <path d="M5 4h14v2H5zm0 16h14v2H5zM3 10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">When</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">Summer 2027</div>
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
                      <path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Format</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">One intensive week</div>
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
                      <path d="M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Where</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">Alicante</div>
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
                      <path d="M6 2h6v2H6zM4 4h2v2H4zm8 0h2v2h-2zm-8 8h2v2H4zm8 0h2v2h-2zm-6 2h6v2H6zM2 6h2v6H2zm12 0h2v6h-2z" />
                      <path d="M14 8h4v2h-4zm-4 10h2v2h-2zm8-8h2v2h-2zm-6 10h2v2h-2zm6-2h2v2h-2z" />
                      <path d="M12 20h6v2h-6zm-4-6h2v4H8zm12-2h2v6h-2zM7 6h4v2H7z" />
                      <path d="M9 6h2v6H9zm6 8h2v4h-2zm-1-2h3v2h-3z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Price</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">To be confirmed</div>
                </div>
              </div>
              <div className="mb-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-start">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-highlighter text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#A87F10] hover:bg-highlighter-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] "
                >
                  Sign up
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
              <p className="mb-1 text-sm font-medium text-paper/70">Online Labs coming soon</p>
              <div className="@container mt-5">
                <div className="border-t border-paper/15 pt-4">
                  <div className="flex w-fit items-center gap-2 @[380px]:gap-3">
                    <span className="shrink-0 whitespace-nowrap pb-[0.72px] font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-paper/45">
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
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Why this camp</h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              Kids build real projects — apps, games, comics, stories — and learn the skills behind them: critical
              thinking, planning, prompting, problem solving. They learn when to use AI and when not to. No shortcuts on
              homework. No outsourcing their thinking. Creating, not consuming. Last camp, kids who'd barely opened a
              laptop at the start were demoing projects to their families by the end.
            </p>
          </div>
        </div>
      </section>
      <section id="projects" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-2 text-center">
            What kids build at AI Makers Lab
          </h2>
          <p className="text-ink-3 mb-8 text-center">Real projects from our students. No experience needed.</p>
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
      <section id="day" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Day overview</h2>
              <div className="relative space-y-5 pl-8 before:absolute before:left-[0.6875rem] before:top-2 before:h-[calc(100%-1rem)] before:w-[2px] before:bg-ink/15">
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">9:30</div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Drop-off</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">We welcome the kids and get settled in the room.</p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Morning
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Learn + create</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Short instruction, demos, and guided project work.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    ~11:00
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Almuerzo</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">Snack, water, and a reset.</p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Break
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Pool or activity</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Outdoor time, pool time, or supervised movement depending on the day.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Afterward
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">More creating/building</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Back to creating, testing ideas, and solving blockers.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    13:30
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Pick-up</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">Pick-up from the same point as drop-off.</p>
                </div>
              </div>
            </div>
            <div className="rounded-organic-lg bg-linen p-5 md:p-7">
              <h3 className="font-display font-normal text-xl mb-3">What kids learn</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Plan like an architect</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Kids choose an idea, break it into steps, and give AI the context it needs to help build it.
                  </p>
                </div>
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Build and debug</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    They turn a plan into something real, then learn what to do when output is wrong, unclear, or
                    broken.
                  </p>
                </div>
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Test and iterate</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Other kids try the project. Builders learn to spot what is not clear, use feedback, and improve it.
                  </p>
                </div>
                <div className="rounded-organic-md bg-white p-4 shadow-stroke">
                  <h4 className="font-display text-base font-normal text-ink mb-2">Polish and present</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    They practice explaining what they built, how it works, what changed, and why it matters.
                  </p>
                </div>
              </div>
              <div className="mt-3 rounded-organic-md bg-butter px-5 py-4 shadow-stroke">
                <h4 className="font-display text-base font-normal text-ink mb-2">Demo Day</h4>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Families come in for startup-style demos. It is the moment parents get to see what their kids created
                  in one week.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
            >
              Sign up
            </a>
            <p className="text-ink-3 text-sm font-medium mt-3">Online Labs coming soon</p>
          </div>
        </div>
      </section>
      <section
        id="location"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Location</h2>
              <h3 className="font-display text-2xl font-normal text-ink mb-3">
                July 2026: Universidad de Alicante, MiCampus
              </h3>
              <p className="text-ink-2 leading-relaxed mb-4">
                The July 2026 camp ran at MiCampus on the Universidad de Alicante campus in Sant Vicent del Raspeig:
                indoor work rooms, rest areas, and pool and play space for supervised breaks. Camps are in Alicante, and
                we confirm the 2027 venue when the dates go out.
              </p>
              <p className="text-ink-3 text-sm font-medium">
                C/ Alicante 107, 03690 Sant Vicent del Raspeig — the July 2026 venue
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] rounded-organic-md overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/summer-camp-2026/micampus-study-room.webp"
                  alt="MiCampus indoor study room for AI Makers Lab summer camp"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum/85 to-transparent p-3">
                  <p className="text-paper text-sm font-bold">Work room</p>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-organic-md overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/summer-camp-2026/micampus-lounge.webp"
                  alt="MiCampus lounge and rest area"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum/85 to-transparent p-3">
                  <p className="text-paper text-xs font-bold">Rest area</p>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-organic-md overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/summer-camp-2026/micampus-pool.webp"
                  alt="MiCampus swimming pool"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum/85 to-transparent p-3">
                  <p className="text-paper text-xs font-bold">Pool</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative h-72 md:h-96 overflow-hidden flex items-center">
        <img
          src="/blog/demo-day-cohort-1.jpg"
          alt="Families watching a kid present their project on Demo Day"
          className="object-cover h-full w-full"
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectPosition: '30% 60%' }}
          loading="lazy"
          decoding="async"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-plum/70" />
        <div className="relative z-10 w-full px-6 text-center">
          <h2 className="font-display text-2xl md:text-4xl font-normal text-paper leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] max-w-3xl mx-auto">
            In one week, your child will build <span className="text-highlighter">something real.</span>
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
                  Brian brings 15+ years in education and technology. As Director of Udacity's NYC School he launched
                  the first in-person hybrid program, and has taught at NYU, Pratt, and La Nave Nodriza in Madrid. He's
                  built products at Etsy, Bumble, and Udacity used by hundreds of millions of people. Kids at camp learn
                  with the same tools and methods he uses on the job.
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
                Brian brings 15+ years in education and technology. As Director of Udacity's NYC School he launched the
                first in-person hybrid program, and has taught at NYU, Pratt, and La Nave Nodriza in Madrid. He's built
                products at Etsy, Bumble, and Udacity used by hundreds of millions of people. Kids at camp learn with
                the same tools and methods he uses on the job.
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
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">Frequently asked questions</h2>
          <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What ages is this camp for, and do kids need experience?</span>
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
                  July 2026 was a mixed group of 8- to 12-year-olds, and the 2027 ages go out with the dates. No
                  experience needed either way. We get kids from total beginners to ones already tinkering with AI — the
                  work adapts to each kid's level, and the instructor makes sure nobody's lost and nobody's bored.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What will my kid actually do all day?</span>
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
                  Build real projects with AI. Mornings alternate between short instruction, guided project work, snack,
                  supervised breaks, and time to test and share what they made. Full rhythm in "A day at camp" above.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Food, snacks, and breaks?</span>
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
                  July 2026 ran 9:30–13:30, so lunch wasn't included: kids brought a snack and a water bottle, and we
                  took a mid-morning break together with outdoor and pool time. The 2027 timetable goes out with the
                  dates.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">Where does camp take place?</span>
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
                  In Alicante. July 2026 was at Universidad de Alicante, MiCampus — C/ Alicante 107, 03690 Sant Vicent
                  del Raspeig. We confirm the 2027 venue when the dates go out.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What does my kid need to bring?</span>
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
                  A laptop, a snack, and a water bottle. We'll connect with you before camp to make sure the laptop can
                  run the tools we use. School laptops usually work fine.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What if my kid has never used a laptop or AI before?</span>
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
                  Perfectly fine. We start from the basics. Our pilot camp had 7-year-olds who'd barely used a computer
                  and still shipped real projects by the end.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What language is camp taught in?</span>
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
                  July 2026 ran in English with Spanish support throughout, and the instructor is bilingual — it works
                  for Spanish-native kids and for international families on holiday who prefer English. We confirm the
                  2027 language with the dates.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What happens on Demo Day?</span>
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
                  Kids present what they built to their families — startup-style demos, real audience.{' '}
                  <Link
                    to="/blog/demo-day-builder-showcase"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Demo Day
                  </Link>{' '}
                  isn't an extra; kids prepare for it all week.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">How is this different from a robotics or coding camp?</span>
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
                    to="/robotics-vs-ai-for-kids"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Robotics
                  </Link>{' '}
                  camps teach kids to assemble kits. Coding camps teach syntax. AI Makers Lab teaches kids to direct
                  machines with AI — which is what you actually do at a tech company today. All three have value, but AI
                  is the underlying skill that applies everywhere, including robotics.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">How much does it cost and what's included?</span>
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
                  July 2026 was €250 for the week: 20 hours of instruction with AI tools, all materials, and Demo Day.
                  The 2027 price goes out with the dates.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">What happens after camp is over?</span>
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
                  Kids keep everything they build. Families who want to keep going can join our{' '}
                  <Link
                    to="/"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Online AI Labs
                  </Link>
                  , coming soon, or ask their school about bringing AI Makers Lab in.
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
      <section className="relative mt-[var(--header-h)] flex min-h-[calc(100svh-var(--header-h))] items-center overflow-hidden">
        <img
          src="/ai-kids-club/IMG_7294-hero.webp"
          alt="Kids building with AI at AI Makers Lab"
          className="object-cover h-full w-full"
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectPosition: '50% 40%' }}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep/85 via-plum-deep/70 to-plum-deep/50" />
        <div className="relative z-10 w-full px-4 py-8 md:px-6 md:py-12">
          <div className="mx-auto max-w-6xl">
            <div className="w-full rounded-organic-lg bg-plum-deep/80 px-5 py-6 shadow-[inset_0_0_0_2px_rgba(253,246,227,0.28)] backdrop-blur-sm md:max-w-xl md:px-8 md:py-8">
              <h1 className="font-display font-normal text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight text-paper">
                Campamento de
                <br className="hidden md:block" />
                IA en Alicante
              </h1>
              <p className="mb-2 text-lg font-bold leading-snug text-paper md:text-xl">
                El campamento de verano vuelve en 2027.
              </p>
              <p className="mb-5 max-w-lg text-sm leading-relaxed text-paper/75 md:mb-6 md:text-base">
                Las fechas y el precio salen antes de la temporada. Déjanos tu contacto y te avisamos en cuanto estén.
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
                      <path d="M5 4h14v2H5zm0 16h14v2H5zM3 10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Cuándo</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">Verano de 2027</div>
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
                      <path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Formato</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">Una semana intensiva</div>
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
                      <path d="M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Dónde</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">Alicante</div>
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
                      <path d="M6 2h6v2H6zM4 4h2v2H4zm8 0h2v2h-2zm-8 8h2v2H4zm8 0h2v2h-2zm-6 2h6v2H6zM2 6h2v6H2zm12 0h2v6h-2z" />
                      <path d="M14 8h4v2h-4zm-4 10h2v2h-2zm8-8h2v2h-2zm-6 10h2v2h-2zm6-2h2v2h-2z" />
                      <path d="M12 20h6v2h-6zm-4-6h2v4H8zm12-2h2v6h-2zM7 6h4v2H7z" />
                      <path d="M9 6h2v6H9zm6 8h2v4h-2zm-1-2h3v2h-3z" />
                    </svg>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Precio</span>
                  </div>
                  <div className="font-bold leading-tight text-paper">Por confirmar</div>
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
              <p className="mb-1 text-sm font-medium text-paper/70">Labs online, próximamente</p>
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
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Por qué este campamento</h2>
            <p className="text-ink-2 leading-relaxed text-lg">
              Los niños construyen proyectos reales — apps, juegos, cómics, cuentos — y aprenden lo que hay detrás:
              pensamiento crítico, planificación, prompting, resolución de problemas. Aprenden cuándo usar la IA y
              cuándo no. Sin atajos en los deberes. Sin delegar su pensamiento. Crear, no consumir. En el último
              campamento, niños que apenas habían tocado un portátil al empezar ya presentaban proyectos a sus familias
              al final.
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
      <section id="day" className="relative  py-14 md:py-20 px-5 md:px-6 bg-linen text-ink  scroll-mt-28">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Resumen del día</h2>
              <div className="relative space-y-5 pl-8 before:absolute before:left-[0.6875rem] before:top-2 before:h-[calc(100%-1rem)] before:w-[2px] before:bg-ink/15">
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">9:30</div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Llegada</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Recibimos a los niños y nos instalamos en la sala.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Mañana
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Aprender + crear</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Instrucciones cortas, demos y trabajo guiado en proyectos.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    ~11:00
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Almuerzo</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">Snack, agua y un reset.</p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Pausa
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Piscina o actividad</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Tiempo al aire libre, piscina o movimiento supervisado, según el día.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    Después
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Seguir creando/construyendo</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Volvemos a crear, probar ideas y resolver bloqueos.
                  </p>
                </div>
                <div className="relative">
                  <span
                    className="absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-ember-deep mb-1">
                    13:30
                  </div>
                  <h4 className="font-display text-base font-normal text-ink mb-1">Recogida</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">Recogida desde el mismo punto de llegada.</p>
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
                  <h4 className="font-display text-base font-normal text-ink mb-2">Pulir y presentar</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Practican cómo explicar qué han construido, cómo funciona, qué cambió y por qué importa.
                  </p>
                </div>
              </div>
              <div className="mt-3 rounded-organic-md bg-butter px-5 py-4 shadow-stroke">
                <h4 className="font-display text-base font-normal text-ink mb-2">Demo Day</h4>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Las familias vienen a ver demos tipo startup. Es el momento en que los padres ven lo que sus hijos han
                  creado en una semana.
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
            <p className="text-ink-3 text-sm font-medium mt-3">Labs online, próximamente</p>
          </div>
        </div>
      </section>
      <section
        id="location"
        className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink border-y border-ink/15 scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display font-normal text-2xl md:text-3xl mb-4">Dónde</h2>
              <h3 className="font-display text-2xl font-normal text-ink mb-3">Universidad de Alicante, MiCampus</h3>
              <p className="text-ink-2 leading-relaxed mb-4">
                El campamento de julio de 2026 se hizo en MiCampus, en el entorno de la Universidad de Alicante en Sant
                Vicent del Raspeig: salas interiores de trabajo, zonas de descanso y piscina y zona de juego para los
                descansos supervisados. Los campamentos son en Alicante, y la sede de 2027 se confirma junto con las
                fechas.
              </p>
              <p className="text-ink-3 text-sm font-medium">C/ Alicante 107, 03690 Sant Vicent del Raspeig</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] rounded-organic-md overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/summer-camp-2026/micampus-study-room.webp"
                  alt="Sala interior de trabajo de MiCampus para el campamento de AI Makers Lab"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum/85 to-transparent p-3">
                  <p className="text-paper text-sm font-bold">Sala de trabajo</p>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-organic-md overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/summer-camp-2026/micampus-lounge.webp"
                  alt="Zona de descanso de MiCampus"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum/85 to-transparent p-3">
                  <p className="text-paper text-xs font-bold">Descanso</p>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-organic-md overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)]">
                <img
                  src="/summer-camp-2026/micampus-pool.webp"
                  alt="Piscina de MiCampus"
                  className="object-cover h-full w-full"
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 25vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum/85 to-transparent p-3">
                  <p className="text-paper text-xs font-bold">Piscina</p>
                </div>
              </div>
            </div>
          </div>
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
            En una semana, tu hijo construirá <span className="text-highlighter">algo real.</span>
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
                  cientos de millones de personas. En el campamento los niños aprenden con las mismas herramientas y
                  métodos que él usa en el trabajo real.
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
                de millones de personas. En el campamento los niños aprenden con las mismas herramientas y métodos que
                él usa en el trabajo real.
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
                <span className="min-w-0">¿Para qué edades es el campamento y necesitan experiencia?</span>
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
                  En julio de 2026 fue un grupo mixto de 8 a 12 años, y las edades de 2027 salen con las fechas. En
                  cualquier caso, sin experiencia previa: aceptamos desde principiantes totales hasta niños que ya
                  trastean con la IA — el trabajo se adapta al nivel de cada uno, y el instructor se asegura de que
                  nadie se pierda y nadie se aburra.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué hará mi hijo durante el día?</span>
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
                  Construir proyectos reales con IA. Las mañanas alternan entre instrucciones cortas, trabajo guiado en
                  proyectos, snack, pausas supervisadas y tiempo para probar y compartir lo creado. Es un campus de
                  verano práctico: los niños aprenden haciendo, no escuchando teoría todo el día.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Comida, snacks y pausas?</span>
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
                  En julio de 2026 fue de 9:30 a 13:30, así que no incluía comida: los niños traían su snack y su
                  botella de agua, y hacíamos una pausa juntos a media mañana, con tiempo al aire libre y piscina. El
                  horario de 2027 sale con las fechas.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Dónde se realiza el campamento?</span>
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
                  En Alicante. En julio de 2026 fue en Universidad de Alicante, MiCampus — C/ Alicante 107, 03690 Sant
                  Vicent del Raspeig. La sede de 2027 se confirma junto con las fechas.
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
                  Un portátil que funcione, un snack y una botella de agua. Nos conectaremos antes del campamento para
                  asegurarnos de que su portátil puede ejecutar las herramientas que usamos. Los portátiles del cole
                  normalmente funcionan si permiten acceso del navegador a las herramientas.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Y si mi hijo nunca ha usado un portátil o IA?</span>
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
                  Sin problema. Empezamos desde lo básico. En nuestro campamento piloto tuvimos niños de 7 años que
                  apenas habían usado un ordenador y aun así terminaron la semana con proyectos reales.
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
                  En julio de 2026 fue en inglés, con soporte en español durante toda la semana, y el instructor es
                  bilingüe: funciona tanto para niños hispanohablantes como para familias internacionales de visita que
                  prefieren inglés. El idioma de 2027 se confirma junto con las fechas.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué ocurre el Demo Day?</span>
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
                  Los niños presentan lo que han creado a sus familias — demos estilo startup, público real. No es un
                  extra al final de la semana; los niños se preparan para{' '}
                  <Link
                    to="/es/blog/demo-day-constructores"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Demo Day
                  </Link>{' '}
                  durante toda la semana.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿En qué se diferencia de un campamento de robótica o programación?</span>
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
                  Los campamentos de{' '}
                  <Link
                    to="/es/robotica-vs-ia-para-ninos"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    robótica
                  </Link>{' '}
                  enseñan a montar kits. Los de programación enseñan sintaxis. AI Makers Lab enseña a dirigir máquinas
                  con IA — que es lo que realmente se hace en una empresa tecnológica hoy. Los tres tienen valor, pero
                  la IA es la habilidad base que se aplica a todo lo demás, incluida la robótica.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Cuánto cuesta y qué incluye?</span>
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
                  En julio de 2026 fueron 250€ por la semana: 20 horas de clase con herramientas reales de IA, todo el
                  material y Demo Day. El precio de 2027 sale con las fechas.
                </p>
              </div>
            </details>
            <details className="group border-t border-ink/15 first:border-t-0">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">¿Qué pasa después del campamento?</span>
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
                  Los niños se quedan con todo lo que construyen. Las familias que quieran continuar pueden unirse a
                  nuestros{' '}
                  <Link
                    to="/es"
                    className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                  >
                    Labs de IA online
                  </Link>
                  , que llegan pronto, o proponer AI Makers Lab en su colegio.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function CampPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
