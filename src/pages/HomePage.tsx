import { Link } from 'react-router-dom'
import ContactForm from '@/components/sections/ContactForm'
import DrawnUnderline from '@/components/sections/DrawnUnderline'
import ProjectViewers from '@/components/sections/ProjectViewers'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'AI Makers Lab | AI Education for Kids 7 to 14',
    description:
      'We teach kids to understand and use AI responsibly. Ages 7 to 14, no experience needed. In partner schools, online, and at camps.',
    path: '/',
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
        '@type': 'FAQPage',
        '@id': 'https://aimakerslab.org/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is AI Makers Lab?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'AI education for kids, taught through real projects. In our AI Labs, children learn to think critically, understand AI, and direct it to make apps, games, comics and stories. We teach in small groups, with an instructor guiding the learning.',
            },
          },
          {
            '@type': 'Question',
            name: 'What ages is this good for?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Kids ages 7 to 14. Select your child's age in the form below.",
            },
          },
          {
            '@type': 'Question',
            name: 'Do kids need prior experience?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No coding, robotics, or AI experience needed: just curiosity and willingness to experiment. We start from the basics, and beginners have presented finished work at Demo Day.',
            },
          },
          {
            '@type': 'Question',
            name: "What's the schedule?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "School programs follow each school's timetable. Our next camps are Semana Santa and summer 2027 in Alicante, and Online Labs are coming soon. Sign up and we'll tell you when dates are set.",
            },
          },
          {
            '@type': 'Question',
            name: 'Will my child get individual attention?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Groups are small, so the instructor knows what every kid is building and can help in the moment.',
            },
          },
          {
            '@type': 'Question',
            name: 'What language is it taught in?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It depends on the program. In partner schools it runs in English with Spanish support or fully in Spanish, as the school chooses.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where does it take place?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'At partner schools, and at our camps in Alicante. Online Labs are coming soon.',
            },
          },
          {
            '@type': 'Question',
            name: 'What do kids need to bring?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It depends on the program. In partner schools, devices are arranged with the school. For any other program, we tell you what your child needs before the first session.',
            },
          },
          {
            '@type': 'Question',
            name: 'What if my child misses a session?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "We'll share materials and help them catch up. The project-based format means they can pick up where they left off.",
            },
          },
          {
            '@type': 'Question',
            name: 'How much does it cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Partner schools set their own prices. Prices for our upcoming camps and Online Labs will be announced with those programs.',
            },
          },
          {
            '@type': 'Question',
            name: 'How is this different from robotics?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Robotics focuses on building and programming physical machines. AI Makers Lab teaches children to plan, direct AI, evaluate its output and improve it through their own apps, games, comics and stories. The emphasis is on thinking and judgment they can use across AI tools.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is this just more screen time?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "This is creating, not consuming. Kids build real projects: games, stories, apps. Not scrolling or watching. It's the difference between playing piano and listening to music.",
            },
          },
          {
            '@type': 'Question',
            name: 'What happens after the program?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kids keep what they make. They can continue developing their skills through further Labs and camps, taking on more ambitious projects as they gain experience. Ask us about the next available group.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can you run this at our school?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. We run the program inside partner schools: in the school's timetable, with the group size the school sets, and the school handles sign-ups. It can run in English or fully in Spanish, whichever fits the school. El Valle and King's College run it now.",
            },
          },
          {
            '@type': 'Question',
            name: 'Can I bring AI Makers Lab to my community?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "We'd love to talk. We're already in conversation with people who want to run AI Makers Lab where they live, and we're working out what that looks like together with them. If that's you, write to info@aikidsclub.org and tell us about your community.",
            },
          },
        ],
      },
    ],
  },
  es: {
    title: 'AI Makers Lab | Educación en IA para niños de 7 a 14 años · Alicante',
    description:
      'Enseñamos a los niños a entender y usar la IA de forma responsable. De 7 a 14 años, sin experiencia previa. En colegios, online y en campamentos.',
    path: '/es',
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
        '@type': 'FAQPage',
        '@id': 'https://aimakerslab.org/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Qué es AI Makers Lab?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Un programa de educación en IA para niños que aprenden construyendo proyectos reales. En nuestros AI Labs aprenden a pensar de forma crítica, entender la IA y dirigirla para crear apps, juegos, cómics e historias. Trabajamos en grupos pequeños, con un instructor que guía el aprendizaje.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Para qué edades es?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Para niños de 7 a 14 años. Selecciona la edad de tu hijo en el formulario de abajo.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Necesitan experiencia previa?',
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
              text: 'Los programas en colegios siguen el horario de cada colegio. Nuestros próximos campamentos son en Semana Santa y verano de 2027 en Alicante, y los Labs online llegarán pronto. Apúntate y te avisamos cuando haya fechas.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Recibirá mi hijo atención personalizada?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. Los grupos son pequeños, así que el instructor sabe qué está construyendo cada niño y puede ayudar en el momento.',
            },
          },
          {
            '@type': 'Question',
            name: '¿En qué idioma se enseña?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Depende del programa. En los colegios colaboradores se imparte en inglés con apoyo en español o íntegramente en español, según elija el colegio.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Dónde se realiza?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'En colegios colaboradores y en nuestros campamentos en Alicante. Próximamente, también Labs online.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Qué necesitan traer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Depende del programa. En los colegios colaboradores, los dispositivos se acuerdan con el colegio. En cualquier otro programa, te decimos qué necesita tu hijo antes de la primera sesión.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Qué pasa si mi hijo falta a una sesión?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Compartiremos materiales y le ayudaremos a ponerse al día. El formato basado en proyectos permite retomar donde lo dejaron.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Cuánto cuesta?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Cada colegio fija el precio de su programa. Los precios de los próximos campamentos y Labs online se publicarán cuando se anuncien.',
            },
          },
          {
            '@type': 'Question',
            name: '¿En qué se diferencia de la robótica?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'La robótica se centra en construir y programar máquinas físicas. En AI Makers Lab los niños aprenden a planificar, dirigir a la IA, evaluar lo que produce y mejorarlo con sus propias apps, juegos, cómics e historias. Practican una forma de pensar y un criterio que pueden aplicar con distintas herramientas de IA.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Es solo más tiempo de pantalla?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Esto es crear, no consumir. Los niños construyen proyectos reales: juegos, historias, apps. No están navegando ni viendo vídeos. Es la diferencia entre tocar el piano y escuchar música.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Qué pasa después del programa?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Los niños conservan lo que crean. Pueden seguir aprendiendo en otros Labs y campamentos, con proyectos más ambiciosos a medida que ganan experiencia. Pregúntanos por el próximo grupo disponible.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Podéis hacerlo en nuestro colegio?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Sí. Llevamos el programa dentro del colegio: en su horario, con el tamaño de grupo que decide el centro, y las plazas las gestiona el colegio. Se imparte en inglés o íntegramente en español, según lo que prefiera el centro. Ahora mismo funciona en El Valle y en King's College.",
            },
          },
          {
            '@type': 'Question',
            name: '¿Puedo llevar AI Makers Lab a mi ciudad?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Nos encantaría hablarlo. Ya estamos en conversaciones con gente que quiere llevar AI Makers Lab a su zona, y lo estamos definiendo con ellos. Si es tu caso, escríbenos a info@aikidsclub.org y cuéntanos cómo es tu ciudad.',
            },
          },
        ],
      },
    ],
  },
}

function En() {
  return (
    <main style={{ paddingTop: 'calc(env(safe-area-inset-top) + var(--header-h) + 4px)' }} className="relative">
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  md:pt-24 md:pb-32">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid min-w-0 items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
            <div className="min-w-0">
              <div className="mb-4 font-mono text-xs tracking-[0.18em] uppercase text-ember-deep">
                AI Education for Kids
              </div>
              <h1 className="font-display font-normal text-4xl md:text-5xl text-balance">
                We teach kids to understand and use AI responsibly
              </h1>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
                >
                  Sign up
                </a>
                <a
                  href="https://wa.me/34691855591"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-white text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_rgba(22,17,14,0.22)] hover:bg-butter hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] "
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true" focusable="false">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <Link
                to="/schools"
                className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-ink-2 no-underline transition-colors hover:text-ink"
              >
                <span>
                  <span data-doodle-link="hover">Are you a school? Bring AI Makers Lab to your students</span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <div className="@container mt-5">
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
            <div className="swipe relative mt-20 min-w-0 rotate-tilt-a md:mt-0">
              <img
                src="/design/logo-bulb-ink.png"
                alt=""
                aria-hidden="true"
                width="337"
                height="600"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute -top-[58px] left-3 z-[1] w-[58px] rotate-[-7deg] md:-top-[92px] md:left-[18px] md:w-[72px]"
              />
              <img
                src="/p/home/hero-projection.webp"
                alt="Kid presenting the app they built, projected on the wall"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 45vw, 100vw"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="relative z-10 aspect-landscape w-full rounded-organic-lg object-cover shadow-stroke-thick"
                style={{ objectPosition: '48% 10%' }}
              />
            </div>
          </div>
        </div>
      </section>
      <section id="why" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <div>
              <h2 className="font-display font-normal text-3xl leading-[1.1] text-paper md:text-4xl text-balance">
                Why AI Makers Lab
              </h2>
              <svg
                viewBox="0 0 140 12"
                width="140"
                height="12"
                fill="none"
                className="mt-3"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 7c12-6 24 4 36-1s24 5 36 0 20 3 28 1"
                  stroke="#7CC5D9"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="mt-4 max-w-[46ch] space-y-3 text-lg leading-relaxed text-paper/70 md:text-xl text-pretty">
                <p>
                  We teach kids to <strong className="font-bold text-paper whitespace-nowrap">think critically</strong>,
                  to understand what AI actually is, and to direct it, in our{' '}
                  <strong className="font-bold text-paper whitespace-nowrap">AI Labs</strong>, using a{' '}
                  <strong className="font-bold text-paper">curriculum and platform designed for kids</strong>.
                </p>
              </div>
              <p className="mt-8 font-display font-normal text-2xl leading-tight text-paper md:text-3xl text-balance xl:whitespace-nowrap">
                Safe screen time that counts.
              </p>
            </div>
            <figure className="rotate-tilt-a md:order-first">
              <img
                src="/ai-kids-club/IMG_7294-lab.webp"
                alt="Students building their own projects on laptops in an AI Makers Lab Lab, with the session projected on the wall"
                width="1280"
                height="800"
                sizes="(min-width: 768px) 460px, 100vw"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-organic-lg object-cover shadow-stroke-on-dark"
              />
              <figcaption className="mt-5 flex items-start gap-2 text-paper/70">
                <span className="font-hand text-2xl leading-tight">Creating, not consuming.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 28 26"
                  width="28"
                  height="26"
                  className="mt-0.5 flex-none -scale-x-100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M24 23c-9 1-16-4-18-17" />
                  <path d="M2 10l4-5 4 5" />
                </svg>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="crazycat" className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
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
                <pattern id="starfield-cream-1440-20260731-57" patternUnits="userSpaceOnUse" width="1440" height="420">
                  <path
                    fill="#AFD4E0"
                    opacity="1"
                    d="M16 168h2v2h-2ZM464 74h4v4h-4ZM1198 118h4v4h-4ZM748 256h4v4h-4ZM624 340h2v2h-2ZM876 398h2v2h-2ZM100 144h2v2h-2ZM40 148h4v4h-4ZM342 270h2v2h-2ZM1080 28h2v2h-2ZM98 4h2v2h-2ZM98 424h2v2h-2ZM540 60h4v4h-4ZM288 394h4v4h-4ZM512 172h2v2h-2ZM510 174h2v2h-2ZM512 174h2v2h-2ZM514 174h2v2h-2ZM512 176h2v2h-2ZM690 374h2v2h-2ZM72 142h4v4h-4ZM1432 390h2v2h-2ZM820 394h2v2h-2ZM330 242h4v4h-4ZM1044 64h2v2h-2ZM276 140h2v2h-2ZM312 278h2v2h-2ZM608 228h2v2h-2ZM98 106h4v4h-4ZM18 324h4v4h-4ZM1008 306h2v2h-2ZM546 344h2v2h-2ZM1280 270h4v4h-4ZM742 18h4v4h-4ZM438 2h2v2h-2ZM438 422h2v2h-2ZM964 122h4v4h-4ZM766 224h4v4h-4ZM92 222h2v2h-2ZM1066 198h2v2h-2ZM28 402h2v2h-2ZM914 264h2v2h-2ZM336 340h4v4h-4ZM510 390h4v4h-4ZM20 230h2v2h-2ZM18 232h2v2h-2ZM20 232h2v2h-2ZM22 232h2v2h-2ZM20 234h2v2h-2ZM368 64h2v2h-2ZM542 224h2v2h-2ZM92 376h2v2h-2ZM750 290h2v2h-2ZM1088 412h2v2h-2ZM1088 -8h2v2h-2ZM432 78h4v4h-4ZM428 82h4v4h-4ZM432 82h4v4h-4ZM436 82h4v4h-4ZM432 86h4v4h-4ZM1184 70h2v2h-2ZM1248 30h2v2h-2ZM1272 342h2v2h-2ZM462 306h4v4h-4ZM692 376h2v2h-2ZM394 316h2v2h-2ZM630 116h4v4h-4ZM472 410h2v2h-2ZM1390 320h4v4h-4ZM16 60h2v2h-2ZM826 216h2v2h-2ZM438 76h2v2h-2Z"
                  />
                  <path
                    fill="#E9BFD4"
                    opacity="1"
                    d="M1246 68h2v2h-2ZM398 4h2v2h-2ZM398 424h2v2h-2ZM1344 328h2v2h-2ZM708 208h2v2h-2ZM352 110h2v2h-2ZM222 350h4v4h-4ZM196 136h2v2h-2ZM716 396h2v2h-2ZM1264 12h2v2h-2ZM1262 14h2v2h-2ZM1264 14h2v2h-2ZM1266 14h2v2h-2ZM1264 16h2v2h-2ZM266 316h4v4h-4ZM350 398h2v2h-2ZM1338 84h4v4h-4ZM1334 88h4v4h-4ZM1338 88h4v4h-4ZM1342 88h4v4h-4ZM1338 92h4v4h-4ZM152 338h2v2h-2ZM150 340h2v2h-2ZM152 340h2v2h-2ZM154 340h2v2h-2ZM152 342h2v2h-2ZM1248 188h4v4h-4ZM236 306h2v2h-2ZM232 310h2v2h-2ZM236 310h2v2h-2ZM240 310h2v2h-2ZM236 314h2v2h-2ZM1002 276h2v2h-2ZM324 246h4v4h-4ZM450 88h4v4h-4ZM1158 116h2v2h-2ZM1232 362h2v2h-2ZM110 334h2v2h-2ZM884 84h2v2h-2ZM1206 346h2v2h-2ZM1204 348h2v2h-2ZM1206 348h2v2h-2ZM1208 348h2v2h-2ZM1206 350h2v2h-2ZM878 358h2v2h-2ZM856 174h4v4h-4ZM852 178h4v4h-4ZM856 178h4v4h-4ZM860 178h4v4h-4ZM856 182h4v4h-4ZM592 348h2v2h-2ZM284 330h4v4h-4ZM280 334h4v4h-4ZM284 334h4v4h-4ZM288 334h4v4h-4ZM284 338h4v4h-4ZM282 94h2v2h-2ZM1114 286h2v2h-2ZM1112 288h2v2h-2ZM1114 288h2v2h-2ZM1116 288h2v2h-2ZM1114 290h2v2h-2ZM854 304h2v2h-2ZM852 306h2v2h-2ZM854 306h2v2h-2ZM856 306h2v2h-2ZM854 308h2v2h-2ZM478 164h2v2h-2ZM324 266h2v2h-2ZM1252 24h4v4h-4ZM166 64h2v2h-2Z"
                  />
                  <path
                    fill="#F2B0A8"
                    opacity="1"
                    d="M262 396h4v4h-4ZM552 206h2v2h-2ZM906 274h2v2h-2ZM1188 326h2v2h-2ZM1186 328h2v2h-2ZM1188 328h2v2h-2ZM1190 328h2v2h-2ZM1188 330h2v2h-2ZM708 354h2v2h-2ZM968 358h2v2h-2ZM1288 66h4v4h-4ZM728 242h2v2h-2ZM994 198h4v4h-4ZM872 272h2v2h-2ZM330 412h2v2h-2ZM330 -8h2v2h-2ZM1082 48h2v2h-2ZM16 392h4v4h-4ZM38 140h4v4h-4ZM454 218h4v4h-4ZM546 38h2v2h-2ZM782 152h2v2h-2ZM900 236h4v4h-4ZM466 340h2v2h-2ZM646 284h2v2h-2ZM476 326h2v2h-2ZM754 148h4v4h-4ZM910 134h2v2h-2ZM788 198h4v4h-4ZM474 218h2v2h-2ZM858 108h4v4h-4ZM34 288h2v2h-2ZM18 80h2v2h-2ZM1258 224h2v2h-2ZM270 306h2v2h-2ZM1266 36h2v2h-2ZM282 314h2v2h-2ZM156 40h2v2h-2ZM1014 222h2v2h-2ZM914 84h2v2h-2ZM880 204h2v2h-2ZM126 318h4v4h-4ZM1370 144h2v2h-2ZM1210 308h2v2h-2ZM46 140h4v4h-4ZM518 280h2v2h-2ZM1424 392h4v4h-4ZM208 328h2v2h-2ZM1286 260h4v4h-4ZM1292 236h2v2h-2ZM156 20h2v2h-2ZM1396 122h2v2h-2ZM1076 190h2v2h-2ZM402 20h2v2h-2ZM910 74h2v2h-2ZM366 20h2v2h-2ZM1368 346h2v2h-2ZM892 18h2v2h-2ZM404 72h2v2h-2ZM512 12h4v4h-4ZM416 404h4v4h-4ZM148 54h2v2h-2Z"
                  />
                  <path
                    fill="#F5C97A"
                    opacity="1"
                    d="M1298 214h2v2h-2ZM178 150h4v4h-4ZM1256 286h2v2h-2ZM1328 296h2v2h-2ZM188 142h2v2h-2ZM1372 148h4v4h-4ZM1040 338h2v2h-2ZM38 32h2v2h-2ZM36 34h2v2h-2ZM38 34h2v2h-2ZM40 34h2v2h-2ZM38 36h2v2h-2ZM1316 314h4v4h-4ZM306 70h2v2h-2ZM1402 168h4v4h-4ZM494 162h2v2h-2ZM718 130h2v2h-2ZM210 170h2v2h-2ZM238 380h2v2h-2ZM616 104h2v2h-2ZM530 276h2v2h-2ZM178 418h2v2h-2ZM178 -2h2v2h-2ZM888 278h2v2h-2ZM334 402h4v4h-4ZM168 266h2v2h-2ZM1432 358h4v4h-4ZM1428 362h4v4h-4ZM1432 362h4v4h-4ZM1436 362h4v4h-4ZM1432 366h4v4h-4ZM534 152h2v2h-2ZM1114 242h2v2h-2ZM1216 218h2v2h-2ZM1214 220h2v2h-2ZM1216 220h2v2h-2ZM1218 220h2v2h-2ZM1216 222h2v2h-2ZM558 412h4v4h-4ZM558 -8h4v4h-4ZM554 416h4v4h-4ZM554 -4h4v4h-4ZM558 416h4v4h-4ZM558 -4h4v4h-4ZM562 416h4v4h-4ZM562 -4h4v4h-4ZM558 420h4v4h-4ZM558 0h4v4h-4ZM558 160h2v2h-2ZM1066 162h2v2h-2ZM438 340h2v2h-2ZM642 370h4v4h-4ZM1080 298h2v2h-2ZM182 322h2v2h-2ZM676 394h2v2h-2ZM886 330h2v2h-2ZM860 8h2v2h-2ZM624 102h4v4h-4ZM1254 392h2v2h-2ZM778 50h4v4h-4ZM642 102h2v2h-2ZM1232 348h4v4h-4ZM1372 368h2v2h-2ZM272 384h2v2h-2ZM822 316h4v4h-4ZM670 108h4v4h-4ZM182 382h2v2h-2ZM1326 60h2v2h-2ZM596 30h2v2h-2ZM250 156h2v2h-2ZM284 92h2v2h-2ZM960 302h2v2h-2ZM694 250h2v2h-2ZM1326 116h2v2h-2ZM1400 394h4v4h-4ZM474 130h4v4h-4ZM376 114h2v2h-2ZM1264 330h2v2h-2ZM784 276h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="1440" height="100%" fill="url(#starfield-cream-1440-20260731-57)" />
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
                <pattern id="starfield-cream-380-20260731-15" patternUnits="userSpaceOnUse" width="380" height="420">
                  <path
                    fill="#AFD4E0"
                    opacity="1"
                    d="M4 168h2v2h-2ZM122 74h4v4h-4ZM316 118h4v4h-4ZM198 256h4v4h-4ZM164 340h2v2h-2ZM232 398h2v2h-2ZM26 144h2v2h-2ZM10 148h4v4h-4ZM90 270h2v2h-2ZM286 28h2v2h-2ZM26 4h2v2h-2ZM26 424h2v2h-2ZM142 60h4v4h-4ZM76 394h4v4h-4ZM134 172h2v2h-2ZM132 174h2v2h-2ZM134 174h2v2h-2ZM136 174h2v2h-2ZM134 176h2v2h-2ZM182 374h2v2h-2Z"
                  />
                  <path
                    fill="#E9BFD4"
                    opacity="1"
                    d="M330 68h2v2h-2ZM106 4h2v2h-2ZM106 424h2v2h-2ZM354 328h2v2h-2ZM186 208h2v2h-2ZM92 110h2v2h-2ZM58 350h4v4h-4ZM52 136h2v2h-2ZM190 396h2v2h-2ZM334 12h2v2h-2ZM332 14h2v2h-2ZM334 14h2v2h-2ZM336 14h2v2h-2ZM334 16h2v2h-2Z"
                  />
                  <path
                    fill="#F2B0A8"
                    opacity="1"
                    d="M70 396h4v4h-4ZM146 206h2v2h-2ZM238 274h2v2h-2ZM314 326h2v2h-2ZM312 328h2v2h-2ZM314 328h2v2h-2ZM316 328h2v2h-2ZM314 330h2v2h-2ZM186 354h2v2h-2ZM256 358h2v2h-2ZM340 66h4v4h-4ZM192 242h2v2h-2ZM262 198h4v4h-4ZM230 272h2v2h-2ZM88 412h2v2h-2ZM88 -8h2v2h-2ZM286 48h2v2h-2ZM4 392h4v4h-4ZM10 140h4v4h-4ZM120 218h4v4h-4Z"
                  />
                  <path
                    fill="#F5C97A"
                    opacity="1"
                    d="M342 214h2v2h-2ZM48 150h4v4h-4ZM332 286h2v2h-2ZM350 296h2v2h-2ZM50 142h2v2h-2ZM362 148h4v4h-4ZM274 338h2v2h-2ZM10 32h2v2h-2ZM8 34h2v2h-2ZM10 34h2v2h-2ZM12 34h2v2h-2ZM10 36h2v2h-2ZM348 314h4v4h-4ZM80 70h2v2h-2ZM370 168h4v4h-4ZM130 162h2v2h-2ZM190 130h2v2h-2ZM56 170h2v2h-2ZM62 380h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="380" height="100%" fill="url(#starfield-cream-380-20260731-15)" />
            </svg>
          </div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-[4fr_5fr] md:gap-7">
            <div className="flex min-w-0 flex-col">
              <header>
                <h2 className="font-display font-normal text-2xl md:text-3xl text-ink text-balance">
                  We teach kids to build what they imagine.
                </h2>
              </header>
              <figure className="relative mt-8 min-w-0 animate-on-scroll stagger-1 md:min-h-[260px] md:flex-1">
                <div className="overflow-hidden rounded-organic-md bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-a md:absolute md:inset-0">
                  <img
                    src="/p/crazycat/step-1-drawing.webp"
                    alt="A child in a cap drawing a game plan in pencil at an outdoor table"
                    width="960"
                    height="1280"
                    sizes="(min-width: 768px) 460px, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="aspect-game w-full object-cover md:aspect-auto md:h-full"
                    style={{ objectPosition: '50% 58%' }}
                  />
                </div>
              </figure>
            </div>
            <div className="grid min-w-0 content-start gap-5 md:gap-6">
              <figure className="min-w-0 animate-on-scroll stagger-2">
                <div className="overflow-hidden rounded-organic-md bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-b">
                  <img
                    src="/p/crazycat/step-2-plan.webp"
                    alt="The finished pencil plan on one sheet: a room with a cat on a sofa on the left, a maze labelled Maze 1-10 on the right"
                    width="816"
                    height="510"
                    sizes="(min-width: 768px) 580px, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="aspect-game w-full object-cover"
                  />
                </div>
              </figure>
              <div className="grid grid-cols-2 gap-4 md:gap-5">
                <figure className="min-w-0 animate-on-scroll stagger-3">
                  <div className="overflow-hidden rounded-organic-sm bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-a">
                    <img
                      src="/p/crazycat/level-room.webp"
                      alt="The room level of the Crazycat game running, with two cats on a sofa, a clock and a window"
                      width="1280"
                      height="801"
                      sizes="(min-width: 768px) 280px, 50vw"
                      loading="lazy"
                      decoding="async"
                      className="aspect-game w-full object-cover"
                    />
                  </div>
                </figure>
                <figure className="min-w-0 animate-on-scroll stagger-4">
                  <div className="overflow-hidden rounded-organic-sm bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-b">
                    <img
                      src="/p/crazycat/level-maze.webp"
                      alt="The maze level of the Crazycat game running"
                      width="1280"
                      height="800"
                      sizes="(min-width: 768px) 280px, 50vw"
                      loading="lazy"
                      decoding="async"
                      className="aspect-game w-full object-cover"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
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
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="mb-10 text-center animate-on-scroll">
            <h2 className="font-display font-normal text-2xl md:text-3xl mx-auto text-paper">
              See what they're making
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-paper/70">
              Apps, games, comics, and more. No coding experience required.
            </p>
            <svg
              viewBox="0 0 140 12"
              width="140"
              height="12"
              fill="none"
              className="mx-auto mt-6"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M3 7c12-6 24 4 36-1s24 5 36 0 20 3 28 1"
                stroke="#7CC5D9"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </header>
          <div className="grid grid-cols-1 gap-7 pt-9 md:grid-cols-[repeat(3,minmax(0,1fr))] md:gap-5">
            <div className="relative min-w-0 rotate-tilt-a animate-on-scroll stagger-1">
              <span className="tape tape-a">Made by a 2nd grader</span>
              <button
                aria-label="View project: ShadowLight"
                data-open-viewer="shadowlight"
                className="group block w-full min-w-0 overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper no-underline shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi"
              >
                <span className="sr-only">View project</span>
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/mini-camp/optimized/shadowlight-cover-card.webp"
                    alt="ShadowLight: A superhero comic book"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    className="aspect-game w-full object-cover object-top h-full w-full"
                  />
                </span>
                <span className="block px-3.5 pb-3.5 pt-3">
                  <span className="block truncate font-display text-xl font-normal leading-tight">ShadowLight</span>
                  <span className="mt-2 flex min-w-0 items-start gap-2.5">
                    <span className="px-chip" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z" />
                      </svg>
                    </span>
                    <span className="min-w-0 rounded-[9px_3px_11px_4px] bg-coral px-2.5 py-0.5 font-mono text-[9px] font-semibold leading-[1.5] tracking-[0.14em] uppercase text-ink">
                      A superhero comic book
                    </span>
                  </span>
                </span>
              </button>
            </div>
            <div className="relative min-w-0 rotate-tilt-b animate-on-scroll stagger-2">
              <span className="tape tape-b" style={{ top: '-23px', left: '0' }}>
                Made by a 6th grader
              </span>
              <Link
                to="/projects/can-you-fool-them-all"
                aria-label="View project: You Can't Fool Them All"
                className="group block w-full min-w-0 overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper no-underline shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi"
              >
                <span className="sr-only">View project</span>
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/can-you-fool-them-all/card.webp"
                    alt="You Can't Fool Them All: A reverse Turing test"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    className="aspect-game w-full object-cover object-top h-full w-full"
                  />
                </span>
                <span className="block px-3.5 pb-3.5 pt-3">
                  <span className="block truncate font-display text-xl font-normal leading-tight">
                    You Can't Fool Them All
                  </span>
                  <span className="mt-2 flex min-w-0 items-start gap-2.5">
                    <span className="px-chip" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM8 9h2v6H8z" />
                        <path d="M6 11h6v2H6zm8-2h2v2h-2zm2 4h2v2h-2z" />
                      </svg>
                    </span>
                    <span className="min-w-0 rounded-[9px_3px_11px_4px] bg-coral px-2.5 py-0.5 font-mono text-[9px] font-semibold leading-[1.5] tracking-[0.14em] uppercase text-ink">
                      A reverse Turing test
                    </span>
                  </span>
                </span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a animate-on-scroll stagger-3">
              <span className="tape tape-c">Made by 4th and 5th graders</span>
              <button
                aria-label="View project: Halloween House"
                data-open-viewer="halloween"
                className="group block w-full min-w-0 overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper no-underline shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi"
              >
                <span className="sr-only">View project</span>
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/mini-camp/optimized/halloween-cover-card.webp"
                    alt="Halloween House: A 7-chapter mystery novel"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    className="aspect-game w-full object-cover object-top h-full w-full"
                  />
                </span>
                <span className="block px-3.5 pb-3.5 pt-3">
                  <span className="block truncate font-display text-xl font-normal leading-tight">Halloween House</span>
                  <span className="mt-2 flex min-w-0 items-start gap-2.5">
                    <span className="px-chip" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M16 19h2v2H4v-2h10v-2h2v2ZM6 15h8v2H4v2H2v-4h2V5h2v10ZM20 5h2v6h-2v8h-2V5H6V3h14v2Z" />
                      </svg>
                    </span>
                    <span className="min-w-0 rounded-[9px_3px_11px_4px] bg-coral px-2.5 py-0.5 font-mono text-[9px] font-semibold leading-[1.5] tracking-[0.14em] uppercase text-ink">
                      A 7-chapter mystery novel
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut text-paper shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_5px_0_rgba(253,246,227,0.32)] hover:bg-paper/10 hover:shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_2px_0_rgba(253,246,227,0.32)] active:shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_2px_0_rgba(253,246,227,0.32)] hover:translate-y-[3px] active:translate-y-[3px] "
            >
              See all projects
            </Link>
          </div>
        </div>
      </section>
      <ProjectViewers />
      <TestimonialsSection lang="en" />
      <section id="skills" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="mx-auto mb-10 max-w-3xl text-center animate-on-scroll">
            <h2 className="font-display font-normal text-2xl md:text-3xl text-paper">What Kids Learn</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-paper/70">
              Mastering AI requires both technical and thinking skills.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-1">
              <h3 className="font-display font-normal text-xl text-paper">Critical Thinking</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Is this output good? Is it true? Does it solve the problem? Kids learn to evaluate, not just accept, and
                to express their own vision and hold on to it.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-2">
              <h3 className="font-display font-normal text-xl text-paper">Planning</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                The hard part isn't building. It's knowing what to build. Kids learn to break big ideas into specific,
                buildable pieces.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-3">
              <h3 className="font-display font-normal text-xl text-paper">Prompt Engineering</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                The difference between okay output and great output is how you ask. Kids learn to craft specific,
                structured prompts, not just "make it cooler."
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-4">
              <h3 className="font-display font-normal text-xl text-paper">Context Engineering</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                One of the most important AI skills. Without the right context, it doesn't matter how you prompt or
                which model you use. Kids learn to give AI everything it needs to build their vision.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-5">
              <h3 className="font-display font-normal text-xl text-paper">Problem Solving</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Things break. Output isn't right. Kids learn to test, diagnose, and iterate until it works.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-6">
              <h3 className="font-display font-normal text-xl text-paper">AI Is a Tool</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                AI amplifies ideas. It doesn't replace thinking. Kids learn to direct it, not depend on it.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="program" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="animate-on-scroll">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-ember-deep">Programs</p>
            <h2
              data-underline-host="programs"
              className="relative mt-4 text-balance font-display font-normal text-2xl md:text-3xl"
            >
              <DrawnUnderline
                hostSelector="[data-underline-host='programs']"
                signature="AI Makers Lab comes to life in Labs."
              />
              AI Makers Lab comes to life in{' '}
              <span data-underline-target="true" className="relative z-10">
                Labs
              </span>
              .
            </h2>
            <div className="mt-7 grid gap-8 md:grid-cols-[1.35fr_1fr] md:gap-10 md:items-start">
              <div>
                <p className="text-lg leading-relaxed text-ink-2">
                  Children develop critical thinking and put it to work with artificial intelligence in our AI Labs.
                  They learn to decide what's worth creating, to plan, to give the machine what it needs to know, and to
                  judge whether what it makes is any good. We teach the concepts, then they use them to build apps,
                  games, comics, stories and images in Spark, our platform designed for kids.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-ink">
                  Labs culminate in Demo Day, our favorite part. Kids present what they've made to family and friends,
                  startup style.
                </p>
              </div>
              <img
                src="/blog/demo-day-presenting-plush.jpg"
                alt="A student at Demo Day presenting Plush Studio, the app she built, pointing at it on the screen"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 400px, 100vw"
                loading="lazy"
                decoding="async"
                className="aspect-game w-full rounded-organic-lg object-cover shadow-stroke rotate-tilt-b"
              />
            </div>
          </header>
          <div className="mt-12 grid gap-6">
            <article className="p-6 md:p-8 rounded-organic-lg bg-white shadow-stroke animate-on-scroll">
              <h3 className="font-display font-normal text-2xl ">In-School</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-2">
                We bring the program, the instructor and Spark, our AI platform for kids. Schools provide the
                classrooms.
              </p>
              <div className="mt-6 flex flex-col items-start gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center sm:gap-x-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Partner schools</span>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <img src="/logos/el-valle.png" alt="Colegio El Valle" className="w-auto h-9 md:h-10" loading="lazy" />
                  <img
                    src="/logos/kings-college.png"
                    alt="King's College Alicante"
                    className="w-auto h-14 md:h-16"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-6">
                <Link to="/schools" className="font-bold text-ember-deep" data-doodle-link="">
                  Bring AI Makers Lab to your school →
                </Link>
              </div>
            </article>
            <div className="grid gap-6 md:grid-cols-[1.45fr_1fr] md:items-start">
              <article className="p-6 md:p-7 rounded-organic-lg bg-white shadow-stroke animate-on-scroll stagger-2">
                <h3 className="font-display font-normal text-2xl ">Camp</h3>
                <p className="mt-3 leading-relaxed text-ink-2">
                  Day camps by the Mediterranean. Children take a project from first idea to Demo Day in a single week.
                </p>
                <p className="mt-5 text-sm font-bold leading-snug text-ink-2">Alicante, Spain · Spring · Summer 2027</p>
              </article>
              <article className="relative p-6 md:p-7 rounded-organic-lg bg-white shadow-stroke animate-on-scroll stagger-3">
                <span className="tape tape-b" style={{ top: '-6px', left: 'auto', right: '44px' }}>
                  Coming soon
                </span>
                <h3 className="font-display font-normal text-2xl ">Online</h3>
                <p className="mt-3 leading-relaxed text-ink-2">
                  The full AI Makers Lab experience, from home. Wherever home is.
                </p>
              </article>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] w-full"
            >
              Sign up
            </a>
          </div>
        </div>
      </section>
      <section id="who-its-for" className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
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
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="relative z-10 mx-auto max-w-sm text-center">
            <h2 className="font-display font-normal text-4xl leading-tight text-paper">Who it's for</h2>
            <p className="mx-auto mt-3 text-lg leading-relaxed text-paper/70">
              Kids ages 7 to 14.
              <br />
              No experience needed.
            </p>
          </header>
          <div className="mx-auto mt-12 grid max-w-5xl gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:items-start lg:gap-10">
            <figure className="min-w-0 rounded-organic-sm bg-paper p-3 pb-5 shadow-[0_6px_0_rgba(22,17,14,0.35)] lg:mt-0 rotate-tilt-a">
              <div className="overflow-hidden rounded-organic-sm bg-plum-deep">
                <img
                  src="/blog/creator-drawing-to-ai.jpg"
                  alt="They draw first. The screen starts from their drawing, not the machine's idea."
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: '50% 35%' }}
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="font-display text-3xl leading-none text-ink">Ages 7–9</p>
                <p className="mt-2 leading-snug text-ink-2">
                  Are introduced to AI and learn to direct it with voice and tablets.
                </p>
              </figcaption>
            </figure>
            <figure className="min-w-0 rounded-organic-sm bg-paper p-3 pb-5 shadow-[0_6px_0_rgba(22,17,14,0.35)] lg:mt-10 rotate-tilt-b">
              <div className="overflow-hidden rounded-organic-sm bg-plum-deep">
                <img
                  src="/ai-kids-club/band-9-12-b.webp"
                  alt="Building a game on the laptop."
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="font-display text-3xl leading-none text-ink">Ages 9–12</p>
                <p className="mt-2 leading-snug text-ink-2">Move from tablets to computers and go beyond the basics.</p>
              </figcaption>
            </figure>
            <figure className="min-w-0 rounded-organic-sm bg-paper p-3 pb-5 shadow-[0_6px_0_rgba(22,17,14,0.35)] lg:mt-3 sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto rotate-tilt-a">
              <div className="overflow-hidden rounded-organic-sm bg-plum-deep">
                <img
                  src="/ai-kids-club/band-14-16.webp"
                  alt="The oldest in the group, a laptop each."
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="font-display text-3xl leading-none text-ink">Ages 12–14</p>
                <p className="mt-2 leading-snug text-ink-2">Understand AI in depth, and build more complex projects.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="story" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid min-w-0 gap-10 md:grid-cols-[7fr_5fr] md:gap-16">
            <div className="min-w-0">
              <h2 className="font-display font-normal text-2xl md:text-3xl text-balance">Our story</h2>
              <div className="mt-6 grid max-w-[58ch] gap-5 text-lg leading-relaxed text-ink-2">
                <p>
                  We’re Brian and Ariana: a tech leader and educator working in AI, previously at Etsy, Bumble and
                  Udacity, and a data scientist with a background in AI and machine learning.
                </p>
                <p>
                  We’re also parents, which is why we know how important it is for kids to learn to use AI the right
                  way. To understand what it is and what its limitations are. To see themselves as the directors using
                  their own critical thinking and imagination, and not delegating it to a machine.
                </p>
                <p>
                  We started AI Makers Lab by accident, as an experiment with our own kids. So many people asked us to
                  run it for them that we piloted an in-person program, in a pirate watchtower turned vineyard by the
                  Mediterranean. That went so well that now we’re bringing it to schools and the rest of the world.
                </p>
              </div>
            </div>
            <div className="min-w-0">
              <div className="grid grid-cols-2 gap-5">
                <div className="aspect-square w-full overflow-hidden rounded-organic-md bg-white shadow-stroke rotate-tilt-a">
                  <img
                    src="/summer-camp-2026/brian-greene.webp"
                    alt="Brian Greene"
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: '50% 50%', transform: 'scale(1.16)', transformOrigin: '50% 37%' }}
                  />
                </div>
                <div className="aspect-square w-full overflow-hidden rounded-organic-md bg-white shadow-stroke rotate-tilt-b">
                  <img
                    src="/summer-camp-2026/ariana-miguelez.webp"
                    alt="Ariana Miguélez"
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: '50% 63%', transform: 'scale(1)', transformOrigin: '50% 50%' }}
                  />
                </div>
              </div>
              <figure className="mt-8">
                <img
                  src="/ai-kids-club/torre-juana.jpg"
                  alt="Torre Juana, Alicante"
                  width="768"
                  height="576"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full rounded-organic-md object-cover object-[70%_45%] shadow-stroke"
                />
                <figcaption className="mt-2 flex items-start justify-end gap-2 pr-4 text-ink-3">
                  <span className="font-hand text-xl leading-tight text-right">
                    It all started at a pirate watchtower turned vineyard turned AI hub, by the sea.
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 28 26"
                    width="28"
                    height="26"
                    className="mt-0.5 flex-none -scale-x-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M24 23c-9 1-16-4-18-17" />
                    <path d="M2 10l4-5 4 5" />
                  </svg>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="spark" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_0.85fr]">
            <div className="min-w-0">
              <h2 className="font-display font-normal text-2xl md:text-3xl text-paper">
                Kids create in Spark, our AI learning platform
              </h2>
              <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-paper/70">
                We built Spark from the ground up for children’s AI programs, and every AI Makers Lab session runs on
                it. Kids use it to make working apps and games, illustrated stories and comics, and images.
              </p>
            </div>
            <div className="swipe relative min-w-0 rotate-tilt-b">
              <img
                src="/ai-kids-club/spark-workspace-3d.webp"
                alt="The Spark workspace: a student asks how their 3D space game works, Spark explains the code, and the game runs beside the chat"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 40vw, 100vw"
                loading="lazy"
                decoding="async"
                className="relative z-10 aspect-landscape w-full rounded-organic-lg object-cover shadow-stroke-thick"
              />
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-1">
              <h3 className="font-display font-normal text-xl text-paper">Designed for kids</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                An AI learning platform built for children, with safeguards built in. Instructors set up their accounts.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-2">
              <h3 className="font-display font-normal text-xl text-paper">Instructor-supervised</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Instructors guide the learning and manage how and when kids use Spark.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-3">
              <h3 className="font-display font-normal text-xl text-paper">Private by default</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Kids don’t need personal AI accounts. They work within their class, and their work isn’t public unless
                an instructor approves sharing.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="faq" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-9 text-center">FAQ</h2>
          <div data-home-faq="">
            <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What is AI Makers Lab?</span>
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
                    AI education for kids, taught through{' '}
                    <Link
                      to="/projects"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      real projects
                    </Link>
                    . In our AI Labs, children learn to think critically, understand AI, and direct it to make apps,
                    games, comics and stories. We teach in small groups, with an instructor guiding the learning.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What ages is this good for?</span>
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
                  <p>Kids ages 7 to 14. Select your child's age in the form below.</p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Do kids need prior experience?</span>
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
                    No coding, robotics, or AI experience needed: just curiosity and willingness to experiment. We start
                    from the basics, and beginners have presented finished work at{' '}
                    <Link
                      to="/blog/demo-day-builder-showcase"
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
                  <span className="min-w-0">What's the schedule?</span>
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
                    School programs follow each school's timetable. Our next camps are Semana Santa and summer 2027 in
                    Alicante, and Online Labs are coming soon.{' '}
                    <a
                      href="#contact"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      Sign up
                    </a>{' '}
                    and we'll tell you when dates are set.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Will my child get individual attention?</span>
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
                    Yes. Groups are small, so the instructor knows what every kid is building and can help in the
                    moment.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What language is it taught in?</span>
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
                    It depends on the program. In partner schools it runs in English with Spanish support or fully in
                    Spanish, as the school chooses.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Where does it take place?</span>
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
                  <p>At partner schools, and at our camps in Alicante. Online Labs are coming soon.</p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What do kids need to bring?</span>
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
                    It depends on the program. In partner schools, devices are arranged with the school. For any other
                    program, we tell you what your child needs before the first session.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What if my child misses a session?</span>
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
                    We'll share materials and help them catch up. The project-based format means they can pick up where
                    they left off.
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
                    Partner schools set their own prices. Prices for our upcoming camps and Online Labs will be
                    announced with those programs.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">How is this different from robotics?</span>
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
                    focuses on building and programming physical machines. AI Makers Lab teaches children to plan,
                    direct AI, evaluate its output and improve it through their own apps, games, comics and stories. The
                    emphasis is on thinking and judgment they can use across AI tools.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Is this just more screen time?</span>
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
                    This is creating, not consuming. Kids build{' '}
                    <Link
                      to="/projects"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      real projects
                    </Link>
                    : games, stories, apps. Not scrolling or watching. It's the difference between playing piano and
                    listening to music.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What happens after the program?</span>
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
                    Kids keep what they make. They can continue developing their skills through further Labs and camps,
                    taking on more ambitious projects as they gain experience. Ask us about the next available group.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Can you run this at our school?</span>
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
                    Yes. We run the program inside{' '}
                    <Link
                      to="/schools"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      partner schools
                    </Link>
                    : in the school's timetable, with the group size the school sets, and the school handles sign-ups.
                    It can run in English or fully in Spanish, whichever fits the school. El Valle and King's College
                    run it now.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Can I bring AI Makers Lab to my community?</span>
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
                    We'd love to talk. We're already in conversation with people who want to run AI Makers Lab where
                    they live, and we're working out what that looks like together with them. If that's you, write to
                    info@aikidsclub.org and tell us about your community.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="relative  py-16 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="rounded-organic-xl bg-white p-7 text-center shadow-stroke md:p-10 animate-on-scroll">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-ember-deep">Schools & Partners</p>
            <h2 data-underline-host="partners" className="relative font-display font-normal text-2xl md:text-3xl mt-4">
              <DrawnUnderline
                hostSelector="[data-underline-host='partners']"
                signature="Bring AI Makers Lab to your school"
              />
              Bring AI Makers Lab{' '}
              <span data-underline-target="true" className="relative z-10">
                to your school
              </span>
            </h2>
            <p className="mx-auto mb-7 mt-4 max-w-xl leading-relaxed text-ink-2">
              We run AI extracurriculars and workshops inside schools, and partner with academies and camps that want to
              bring AI Makers Lab to their city. See the full program, safety model, and real student results.
            </p>
            <Link
              to="/schools"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
            >
              See the school program
            </Link>
          </div>
        </div>
      </section>
      <ContactForm lang="en" source="contact-form" surface="plum" />
    </main>
  )
}

function Es() {
  return (
    <main style={{ paddingTop: 'calc(env(safe-area-inset-top) + var(--header-h) + 4px)' }} className="relative">
      <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  md:pt-24 md:pb-32">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid min-w-0 items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
            <div className="min-w-0">
              <div className="mb-4 font-mono text-xs tracking-[0.18em] uppercase text-ember-deep">
                Educación en IA para niños
              </div>
              <h1 className="font-display font-normal text-4xl md:text-5xl text-balance">
                Enseñamos a los niños a entender y usar la IA de forma responsable
              </h1>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
                >
                  Apúntate
                </a>
                <a
                  href="https://wa.me/34691855591"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-white text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_rgba(22,17,14,0.22)] hover:bg-butter hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_rgba(22,17,14,0.22)] "
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true" focusable="false">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <Link
                to="/es/colegios"
                className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-ink-2 no-underline transition-colors hover:text-ink"
              >
                <span>
                  <span data-doodle-link="hover">¿Eres un colegio? Lleva AI Makers Lab a tus alumnos</span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <div className="@container mt-5">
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
            <div className="swipe relative mt-20 min-w-0 rotate-tilt-a md:mt-0">
              <img
                src="/design/logo-bulb-ink.png"
                alt=""
                aria-hidden="true"
                width="337"
                height="600"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute -top-[58px] left-3 z-[1] w-[58px] rotate-[-7deg] md:-top-[92px] md:left-[18px] md:w-[72px]"
              />
              <img
                src="/p/home/hero-projection.webp"
                alt="Niño presentando la app que ha construido, proyectada en la pared"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 45vw, 100vw"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="relative z-10 aspect-landscape w-full rounded-organic-lg object-cover shadow-stroke-thick"
                style={{ objectPosition: '48% 10%' }}
              />
            </div>
          </div>
        </div>
      </section>
      <section id="why" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <div>
              <h2 className="font-display font-normal text-3xl leading-[1.1] text-paper md:text-4xl text-balance">
                Por qué AI Makers Lab
              </h2>
              <svg
                viewBox="0 0 140 12"
                width="140"
                height="12"
                fill="none"
                className="mt-3"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 7c12-6 24 4 36-1s24 5 36 0 20 3 28 1"
                  stroke="#7CC5D9"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="mt-4 max-w-[46ch] space-y-3 text-lg leading-relaxed text-paper/70 md:text-xl text-pretty">
                <p>
                  Enseñamos a los niños a <strong className="font-bold text-paper">pensar de forma crítica</strong>, a
                  entender qué es realmente la IA y a dirigirla, en nuestros{' '}
                  <strong className="font-bold text-paper whitespace-nowrap">AI Labs</strong>, con un{' '}
                  <strong className="font-bold text-paper">programa y una plataforma diseñados para niños</strong>.
                </p>
              </div>
              <p className="mt-8 font-display font-normal text-2xl leading-tight text-paper md:text-3xl text-balance xl:whitespace-nowrap">
                Tiempo de pantalla seguro y que cuenta.
              </p>
            </div>
            <figure className="rotate-tilt-a md:order-first">
              <img
                src="/ai-kids-club/IMG_7294-lab.webp"
                alt="Alumnos construyendo sus propios proyectos con portátiles en un Lab de AI Makers Lab, con la sesión proyectada en la pared"
                width="1280"
                height="800"
                sizes="(min-width: 768px) 460px, 100vw"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-organic-lg object-cover shadow-stroke-on-dark"
              />
              <figcaption className="mt-5 flex items-start gap-2 text-paper/70">
                <span className="font-hand text-2xl leading-tight">Crear, no consumir.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 28 26"
                  width="28"
                  height="26"
                  className="mt-0.5 flex-none -scale-x-100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M24 23c-9 1-16-4-18-17" />
                  <path d="M2 10l4-5 4 5" />
                </svg>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="crazycat" className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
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
                <pattern id="starfield-cream-1440-20260731-57" patternUnits="userSpaceOnUse" width="1440" height="420">
                  <path
                    fill="#AFD4E0"
                    opacity="1"
                    d="M16 168h2v2h-2ZM464 74h4v4h-4ZM1198 118h4v4h-4ZM748 256h4v4h-4ZM624 340h2v2h-2ZM876 398h2v2h-2ZM100 144h2v2h-2ZM40 148h4v4h-4ZM342 270h2v2h-2ZM1080 28h2v2h-2ZM98 4h2v2h-2ZM98 424h2v2h-2ZM540 60h4v4h-4ZM288 394h4v4h-4ZM512 172h2v2h-2ZM510 174h2v2h-2ZM512 174h2v2h-2ZM514 174h2v2h-2ZM512 176h2v2h-2ZM690 374h2v2h-2ZM72 142h4v4h-4ZM1432 390h2v2h-2ZM820 394h2v2h-2ZM330 242h4v4h-4ZM1044 64h2v2h-2ZM276 140h2v2h-2ZM312 278h2v2h-2ZM608 228h2v2h-2ZM98 106h4v4h-4ZM18 324h4v4h-4ZM1008 306h2v2h-2ZM546 344h2v2h-2ZM1280 270h4v4h-4ZM742 18h4v4h-4ZM438 2h2v2h-2ZM438 422h2v2h-2ZM964 122h4v4h-4ZM766 224h4v4h-4ZM92 222h2v2h-2ZM1066 198h2v2h-2ZM28 402h2v2h-2ZM914 264h2v2h-2ZM336 340h4v4h-4ZM510 390h4v4h-4ZM20 230h2v2h-2ZM18 232h2v2h-2ZM20 232h2v2h-2ZM22 232h2v2h-2ZM20 234h2v2h-2ZM368 64h2v2h-2ZM542 224h2v2h-2ZM92 376h2v2h-2ZM750 290h2v2h-2ZM1088 412h2v2h-2ZM1088 -8h2v2h-2ZM432 78h4v4h-4ZM428 82h4v4h-4ZM432 82h4v4h-4ZM436 82h4v4h-4ZM432 86h4v4h-4ZM1184 70h2v2h-2ZM1248 30h2v2h-2ZM1272 342h2v2h-2ZM462 306h4v4h-4ZM692 376h2v2h-2ZM394 316h2v2h-2ZM630 116h4v4h-4ZM472 410h2v2h-2ZM1390 320h4v4h-4ZM16 60h2v2h-2ZM826 216h2v2h-2ZM438 76h2v2h-2Z"
                  />
                  <path
                    fill="#E9BFD4"
                    opacity="1"
                    d="M1246 68h2v2h-2ZM398 4h2v2h-2ZM398 424h2v2h-2ZM1344 328h2v2h-2ZM708 208h2v2h-2ZM352 110h2v2h-2ZM222 350h4v4h-4ZM196 136h2v2h-2ZM716 396h2v2h-2ZM1264 12h2v2h-2ZM1262 14h2v2h-2ZM1264 14h2v2h-2ZM1266 14h2v2h-2ZM1264 16h2v2h-2ZM266 316h4v4h-4ZM350 398h2v2h-2ZM1338 84h4v4h-4ZM1334 88h4v4h-4ZM1338 88h4v4h-4ZM1342 88h4v4h-4ZM1338 92h4v4h-4ZM152 338h2v2h-2ZM150 340h2v2h-2ZM152 340h2v2h-2ZM154 340h2v2h-2ZM152 342h2v2h-2ZM1248 188h4v4h-4ZM236 306h2v2h-2ZM232 310h2v2h-2ZM236 310h2v2h-2ZM240 310h2v2h-2ZM236 314h2v2h-2ZM1002 276h2v2h-2ZM324 246h4v4h-4ZM450 88h4v4h-4ZM1158 116h2v2h-2ZM1232 362h2v2h-2ZM110 334h2v2h-2ZM884 84h2v2h-2ZM1206 346h2v2h-2ZM1204 348h2v2h-2ZM1206 348h2v2h-2ZM1208 348h2v2h-2ZM1206 350h2v2h-2ZM878 358h2v2h-2ZM856 174h4v4h-4ZM852 178h4v4h-4ZM856 178h4v4h-4ZM860 178h4v4h-4ZM856 182h4v4h-4ZM592 348h2v2h-2ZM284 330h4v4h-4ZM280 334h4v4h-4ZM284 334h4v4h-4ZM288 334h4v4h-4ZM284 338h4v4h-4ZM282 94h2v2h-2ZM1114 286h2v2h-2ZM1112 288h2v2h-2ZM1114 288h2v2h-2ZM1116 288h2v2h-2ZM1114 290h2v2h-2ZM854 304h2v2h-2ZM852 306h2v2h-2ZM854 306h2v2h-2ZM856 306h2v2h-2ZM854 308h2v2h-2ZM478 164h2v2h-2ZM324 266h2v2h-2ZM1252 24h4v4h-4ZM166 64h2v2h-2Z"
                  />
                  <path
                    fill="#F2B0A8"
                    opacity="1"
                    d="M262 396h4v4h-4ZM552 206h2v2h-2ZM906 274h2v2h-2ZM1188 326h2v2h-2ZM1186 328h2v2h-2ZM1188 328h2v2h-2ZM1190 328h2v2h-2ZM1188 330h2v2h-2ZM708 354h2v2h-2ZM968 358h2v2h-2ZM1288 66h4v4h-4ZM728 242h2v2h-2ZM994 198h4v4h-4ZM872 272h2v2h-2ZM330 412h2v2h-2ZM330 -8h2v2h-2ZM1082 48h2v2h-2ZM16 392h4v4h-4ZM38 140h4v4h-4ZM454 218h4v4h-4ZM546 38h2v2h-2ZM782 152h2v2h-2ZM900 236h4v4h-4ZM466 340h2v2h-2ZM646 284h2v2h-2ZM476 326h2v2h-2ZM754 148h4v4h-4ZM910 134h2v2h-2ZM788 198h4v4h-4ZM474 218h2v2h-2ZM858 108h4v4h-4ZM34 288h2v2h-2ZM18 80h2v2h-2ZM1258 224h2v2h-2ZM270 306h2v2h-2ZM1266 36h2v2h-2ZM282 314h2v2h-2ZM156 40h2v2h-2ZM1014 222h2v2h-2ZM914 84h2v2h-2ZM880 204h2v2h-2ZM126 318h4v4h-4ZM1370 144h2v2h-2ZM1210 308h2v2h-2ZM46 140h4v4h-4ZM518 280h2v2h-2ZM1424 392h4v4h-4ZM208 328h2v2h-2ZM1286 260h4v4h-4ZM1292 236h2v2h-2ZM156 20h2v2h-2ZM1396 122h2v2h-2ZM1076 190h2v2h-2ZM402 20h2v2h-2ZM910 74h2v2h-2ZM366 20h2v2h-2ZM1368 346h2v2h-2ZM892 18h2v2h-2ZM404 72h2v2h-2ZM512 12h4v4h-4ZM416 404h4v4h-4ZM148 54h2v2h-2Z"
                  />
                  <path
                    fill="#F5C97A"
                    opacity="1"
                    d="M1298 214h2v2h-2ZM178 150h4v4h-4ZM1256 286h2v2h-2ZM1328 296h2v2h-2ZM188 142h2v2h-2ZM1372 148h4v4h-4ZM1040 338h2v2h-2ZM38 32h2v2h-2ZM36 34h2v2h-2ZM38 34h2v2h-2ZM40 34h2v2h-2ZM38 36h2v2h-2ZM1316 314h4v4h-4ZM306 70h2v2h-2ZM1402 168h4v4h-4ZM494 162h2v2h-2ZM718 130h2v2h-2ZM210 170h2v2h-2ZM238 380h2v2h-2ZM616 104h2v2h-2ZM530 276h2v2h-2ZM178 418h2v2h-2ZM178 -2h2v2h-2ZM888 278h2v2h-2ZM334 402h4v4h-4ZM168 266h2v2h-2ZM1432 358h4v4h-4ZM1428 362h4v4h-4ZM1432 362h4v4h-4ZM1436 362h4v4h-4ZM1432 366h4v4h-4ZM534 152h2v2h-2ZM1114 242h2v2h-2ZM1216 218h2v2h-2ZM1214 220h2v2h-2ZM1216 220h2v2h-2ZM1218 220h2v2h-2ZM1216 222h2v2h-2ZM558 412h4v4h-4ZM558 -8h4v4h-4ZM554 416h4v4h-4ZM554 -4h4v4h-4ZM558 416h4v4h-4ZM558 -4h4v4h-4ZM562 416h4v4h-4ZM562 -4h4v4h-4ZM558 420h4v4h-4ZM558 0h4v4h-4ZM558 160h2v2h-2ZM1066 162h2v2h-2ZM438 340h2v2h-2ZM642 370h4v4h-4ZM1080 298h2v2h-2ZM182 322h2v2h-2ZM676 394h2v2h-2ZM886 330h2v2h-2ZM860 8h2v2h-2ZM624 102h4v4h-4ZM1254 392h2v2h-2ZM778 50h4v4h-4ZM642 102h2v2h-2ZM1232 348h4v4h-4ZM1372 368h2v2h-2ZM272 384h2v2h-2ZM822 316h4v4h-4ZM670 108h4v4h-4ZM182 382h2v2h-2ZM1326 60h2v2h-2ZM596 30h2v2h-2ZM250 156h2v2h-2ZM284 92h2v2h-2ZM960 302h2v2h-2ZM694 250h2v2h-2ZM1326 116h2v2h-2ZM1400 394h4v4h-4ZM474 130h4v4h-4ZM376 114h2v2h-2ZM1264 330h2v2h-2ZM784 276h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="1440" height="100%" fill="url(#starfield-cream-1440-20260731-57)" />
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
                <pattern id="starfield-cream-380-20260731-15" patternUnits="userSpaceOnUse" width="380" height="420">
                  <path
                    fill="#AFD4E0"
                    opacity="1"
                    d="M4 168h2v2h-2ZM122 74h4v4h-4ZM316 118h4v4h-4ZM198 256h4v4h-4ZM164 340h2v2h-2ZM232 398h2v2h-2ZM26 144h2v2h-2ZM10 148h4v4h-4ZM90 270h2v2h-2ZM286 28h2v2h-2ZM26 4h2v2h-2ZM26 424h2v2h-2ZM142 60h4v4h-4ZM76 394h4v4h-4ZM134 172h2v2h-2ZM132 174h2v2h-2ZM134 174h2v2h-2ZM136 174h2v2h-2ZM134 176h2v2h-2ZM182 374h2v2h-2Z"
                  />
                  <path
                    fill="#E9BFD4"
                    opacity="1"
                    d="M330 68h2v2h-2ZM106 4h2v2h-2ZM106 424h2v2h-2ZM354 328h2v2h-2ZM186 208h2v2h-2ZM92 110h2v2h-2ZM58 350h4v4h-4ZM52 136h2v2h-2ZM190 396h2v2h-2ZM334 12h2v2h-2ZM332 14h2v2h-2ZM334 14h2v2h-2ZM336 14h2v2h-2ZM334 16h2v2h-2Z"
                  />
                  <path
                    fill="#F2B0A8"
                    opacity="1"
                    d="M70 396h4v4h-4ZM146 206h2v2h-2ZM238 274h2v2h-2ZM314 326h2v2h-2ZM312 328h2v2h-2ZM314 328h2v2h-2ZM316 328h2v2h-2ZM314 330h2v2h-2ZM186 354h2v2h-2ZM256 358h2v2h-2ZM340 66h4v4h-4ZM192 242h2v2h-2ZM262 198h4v4h-4ZM230 272h2v2h-2ZM88 412h2v2h-2ZM88 -8h2v2h-2ZM286 48h2v2h-2ZM4 392h4v4h-4ZM10 140h4v4h-4ZM120 218h4v4h-4Z"
                  />
                  <path
                    fill="#F5C97A"
                    opacity="1"
                    d="M342 214h2v2h-2ZM48 150h4v4h-4ZM332 286h2v2h-2ZM350 296h2v2h-2ZM50 142h2v2h-2ZM362 148h4v4h-4ZM274 338h2v2h-2ZM10 32h2v2h-2ZM8 34h2v2h-2ZM10 34h2v2h-2ZM12 34h2v2h-2ZM10 36h2v2h-2ZM348 314h4v4h-4ZM80 70h2v2h-2ZM370 168h4v4h-4ZM130 162h2v2h-2ZM190 130h2v2h-2ZM56 170h2v2h-2ZM62 380h2v2h-2Z"
                  />
                </pattern>
              </defs>
              <rect width="380" height="100%" fill="url(#starfield-cream-380-20260731-15)" />
            </svg>
          </div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-[4fr_5fr] md:gap-7">
            <div className="flex min-w-0 flex-col">
              <header>
                <h2 className="font-display font-normal text-2xl md:text-3xl text-ink text-balance">
                  Enseñamos a los niños a construir lo que imaginan.
                </h2>
              </header>
              <figure className="relative mt-8 min-w-0 animate-on-scroll stagger-1 md:min-h-[260px] md:flex-1">
                <div className="overflow-hidden rounded-organic-md bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-a md:absolute md:inset-0">
                  <img
                    src="/p/crazycat/step-1-drawing.webp"
                    alt="Una niña con gorra dibujando a lápiz el plan de un juego en una mesa al aire libre"
                    width="960"
                    height="1280"
                    sizes="(min-width: 768px) 460px, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="aspect-game w-full object-cover md:aspect-auto md:h-full"
                    style={{ objectPosition: '50% 58%' }}
                  />
                </div>
              </figure>
            </div>
            <div className="grid min-w-0 content-start gap-5 md:gap-6">
              <figure className="min-w-0 animate-on-scroll stagger-2">
                <div className="overflow-hidden rounded-organic-md bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-b">
                  <img
                    src="/p/crazycat/step-2-plan.webp"
                    alt="El plan terminado en una hoja: a la izquierda una habitación con un gato en un sofá, a la derecha un laberinto con la etiqueta Maze 1-10"
                    width="816"
                    height="510"
                    sizes="(min-width: 768px) 580px, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="aspect-game w-full object-cover"
                  />
                </div>
              </figure>
              <div className="grid grid-cols-2 gap-4 md:gap-5">
                <figure className="min-w-0 animate-on-scroll stagger-3">
                  <div className="overflow-hidden rounded-organic-sm bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-a">
                    <img
                      src="/p/crazycat/level-room.webp"
                      alt="El nivel de la habitación del juego Crazycat funcionando, con dos gatos en un sofá, un reloj y una ventana"
                      width="1280"
                      height="801"
                      sizes="(min-width: 768px) 280px, 50vw"
                      loading="lazy"
                      decoding="async"
                      className="aspect-game w-full object-cover"
                    />
                  </div>
                </figure>
                <figure className="min-w-0 animate-on-scroll stagger-4">
                  <div className="overflow-hidden rounded-organic-sm bg-paper shadow-[0_0_0_2px_rgba(61,36,58,0.20)] rotate-tilt-b">
                    <img
                      src="/p/crazycat/level-maze.webp"
                      alt="El nivel del laberinto del juego Crazycat funcionando"
                      width="1280"
                      height="800"
                      sizes="(min-width: 768px) 280px, 50vw"
                      loading="lazy"
                      decoding="async"
                      className="aspect-game w-full object-cover"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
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
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="mb-10 text-center animate-on-scroll">
            <h2 className="font-display font-normal text-2xl md:text-3xl mx-auto text-paper">Mira lo que crean</h2>
            <p className="mx-auto mt-4 max-w-2xl text-paper/70">
              Apps, juegos, cómics y más. Sin experiencia en programación.
            </p>
            <svg
              viewBox="0 0 140 12"
              width="140"
              height="12"
              fill="none"
              className="mx-auto mt-6"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M3 7c12-6 24 4 36-1s24 5 36 0 20 3 28 1"
                stroke="#7CC5D9"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </header>
          <div className="grid grid-cols-1 gap-7 pt-9 md:grid-cols-[repeat(3,minmax(0,1fr))] md:gap-5">
            <div className="relative min-w-0 rotate-tilt-a animate-on-scroll stagger-1">
              <span className="tape tape-a">Hecho por alumno de 2º</span>
              <button
                aria-label="Ver proyecto: ShadowLight"
                data-open-viewer="shadowlight"
                className="group block w-full min-w-0 overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper no-underline shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi"
              >
                <span className="sr-only">Ver proyecto</span>
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/mini-camp/optimized/shadowlight-cover-card.webp"
                    alt="ShadowLight: Un cómic de superhéroes"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    className="aspect-game w-full object-cover object-top h-full w-full"
                  />
                </span>
                <span className="block px-3.5 pb-3.5 pt-3">
                  <span className="block truncate font-display text-xl font-normal leading-tight">ShadowLight</span>
                  <span className="mt-2 flex min-w-0 items-start gap-2.5">
                    <span className="px-chip" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z" />
                      </svg>
                    </span>
                    <span className="min-w-0 rounded-[9px_3px_11px_4px] bg-coral px-2.5 py-0.5 font-mono text-[9px] font-semibold leading-[1.5] tracking-[0.14em] uppercase text-ink">
                      Un cómic de superhéroes
                    </span>
                  </span>
                </span>
              </button>
            </div>
            <div className="relative min-w-0 rotate-tilt-b animate-on-scroll stagger-2">
              <span className="tape tape-b" style={{ top: '-23px', left: '0' }}>
                Hecho por alumno de 6º
              </span>
              <Link
                to="/es/proyectos/can-you-fool-them-all"
                aria-label="Ver proyecto: You Can't Fool Them All"
                className="group block w-full min-w-0 overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper no-underline shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi"
              >
                <span className="sr-only">Ver proyecto</span>
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/p/can-you-fool-them-all/card.webp"
                    alt="You Can't Fool Them All: Un test de Turing inverso"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    className="aspect-game w-full object-cover object-top h-full w-full"
                  />
                </span>
                <span className="block px-3.5 pb-3.5 pt-3">
                  <span className="block truncate font-display text-xl font-normal leading-tight">
                    You Can't Fool Them All
                  </span>
                  <span className="mt-2 flex min-w-0 items-start gap-2.5">
                    <span className="px-chip" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM8 9h2v6H8z" />
                        <path d="M6 11h6v2H6zm8-2h2v2h-2zm2 4h2v2h-2z" />
                      </svg>
                    </span>
                    <span className="min-w-0 rounded-[9px_3px_11px_4px] bg-coral px-2.5 py-0.5 font-mono text-[9px] font-semibold leading-[1.5] tracking-[0.14em] uppercase text-ink">
                      Un test de Turing inverso
                    </span>
                  </span>
                </span>
              </Link>
            </div>
            <div className="relative min-w-0 rotate-tilt-a animate-on-scroll stagger-3">
              <span className="tape tape-c">Hecho por alumnos de 4º y 5º</span>
              <button
                aria-label="Ver proyecto: Halloween House"
                data-open-viewer="halloween"
                className="group block w-full min-w-0 overflow-hidden rounded-organic-lg bg-plum-raised text-left text-paper no-underline shadow-[inset_0_0_0_2px_rgba(253,246,227,0.42)] transition-colors duration-150 hover:bg-plum-hi"
              >
                <span className="sr-only">Ver proyecto</span>
                <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                  <img
                    src="/mini-camp/optimized/halloween-cover-card.webp"
                    alt="Halloween House: Una novela de misterio de 7 capítulos"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    className="aspect-game w-full object-cover object-top h-full w-full"
                  />
                </span>
                <span className="block px-3.5 pb-3.5 pt-3">
                  <span className="block truncate font-display text-xl font-normal leading-tight">Halloween House</span>
                  <span className="mt-2 flex min-w-0 items-start gap-2.5">
                    <span className="px-chip" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M16 19h2v2H4v-2h10v-2h2v2ZM6 15h8v2H4v2H2v-4h2V5h2v10ZM20 5h2v6h-2v8h-2V5H6V3h14v2Z" />
                      </svg>
                    </span>
                    <span className="min-w-0 rounded-[9px_3px_11px_4px] bg-coral px-2.5 py-0.5 font-mono text-[9px] font-semibold leading-[1.5] tracking-[0.14em] uppercase text-ink">
                      Una novela de misterio de 7 capítulos
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/es/proyectos"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut text-paper shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_5px_0_rgba(253,246,227,0.32)] hover:bg-paper/10 hover:shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_2px_0_rgba(253,246,227,0.32)] active:shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.55),0_2px_0_rgba(253,246,227,0.32)] hover:translate-y-[3px] active:translate-y-[3px] "
            >
              Ver todos los proyectos
            </Link>
          </div>
        </div>
      </section>
      <ProjectViewers />
      <TestimonialsSection lang="es" />
      <section id="skills" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="mx-auto mb-10 max-w-3xl text-center animate-on-scroll">
            <h2 className="font-display font-normal text-2xl md:text-3xl text-paper">Qué aprenden los niños</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-paper/70">
              Dominar la IA requiere tanto habilidades técnicas como de pensamiento.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-1">
              <h3 className="font-display font-normal text-xl text-paper">Pensamiento crítico</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                ¿Es bueno este resultado? ¿Es verdad? ¿Resuelve el problema? Los niños aprenden a evaluar, no solo
                aceptar, y a expresar su propia visión y mantenerla.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-2">
              <h3 className="font-display font-normal text-xl text-paper">Planificación</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Lo difícil no es construir. Es saber qué construir. Los niños aprenden a dividir grandes ideas en piezas
                específicas y construibles.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-3">
              <h3 className="font-display font-normal text-xl text-paper">Ingeniería de Prompts</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                La diferencia entre un resultado normal y uno excelente es saber cómo formular preguntas. Los niños
                aprenden a usar prompts específicos y estructurados para ir más allá de lo superficial.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-4">
              <h3 className="font-display font-normal text-xl text-paper">Ingeniería de Contexto</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Una de las habilidades más importantes de la IA. Sin el contexto adecuado, da igual cómo formules el
                prompt o qué modelo uses. Los niños aprenden a darle a la IA todo lo que necesita para construir su
                visión.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-5">
              <h3 className="font-display font-normal text-xl text-paper">Resolución de problemas</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Las cosas se rompen. El resultado no es correcto. Los niños aprenden a probar, diagnosticar y repetir
                hasta lograr que todo funcione.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-6">
              <h3 className="font-display font-normal text-xl text-paper">La IA es una herramienta</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                La IA amplifica ideas. No reemplaza el pensamiento. Los niños aprenden a dirigirla, no a depender de
                ella.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="program" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="animate-on-scroll">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-ember-deep">Programas</p>
            <h2
              data-underline-host="programs"
              className="relative mt-4 text-balance font-display font-normal text-2xl md:text-3xl"
            >
              <DrawnUnderline
                hostSelector="[data-underline-host='programs']"
                signature="AI Makers Lab cobra vida en los Labs."
              />
              AI Makers Lab cobra vida en los{' '}
              <span data-underline-target="true" className="relative z-10">
                Labs
              </span>
              .
            </h2>
            <div className="mt-7 grid gap-8 md:grid-cols-[1.35fr_1fr] md:gap-10 md:items-start">
              <div>
                <p className="text-lg leading-relaxed text-ink-2">
                  Los niños desarrollan pensamiento crítico y lo ponen a trabajar con la inteligencia artificial en
                  nuestros Labs de IA. Aprenden a decidir qué merece la pena crear, a planificar, a darle a la máquina
                  lo que necesita saber y a juzgar si lo que hace sirve. Enseñamos los conceptos y después los usan para
                  construir apps, juegos, cómics, historias e imágenes en Spark, nuestra plataforma de IA diseñada para
                  niños.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-ink">
                  Los Labs culminan en el Demo Day, nuestra parte favorita. Los alumnos presentan lo que han hecho a
                  familia y amigos, al estilo de una startup.
                </p>
              </div>
              <img
                src="/blog/demo-day-presenting-plush.jpg"
                alt="Una alumna en el Demo Day presentando Plush Studio, la app que creó, señalándola en la pantalla"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 400px, 100vw"
                loading="lazy"
                decoding="async"
                className="aspect-game w-full rounded-organic-lg object-cover shadow-stroke rotate-tilt-b"
              />
            </div>
          </header>
          <div className="mt-12 grid gap-6">
            <article className="p-6 md:p-8 rounded-organic-lg bg-white shadow-stroke animate-on-scroll">
              <h3 className="font-display font-normal text-2xl ">En el colegio</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-2">
                Nosotros ponemos el programa, el instructor y Spark, nuestra plataforma de IA para niños. Los colegios
                ponen las aulas.
              </p>
              <div className="mt-6 flex flex-col items-start gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center sm:gap-x-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Colegios asociados</span>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <img src="/logos/el-valle.png" alt="Colegio El Valle" className="w-auto h-9 md:h-10" loading="lazy" />
                  <img
                    src="/logos/kings-college.png"
                    alt="King's College Alicante"
                    className="w-auto h-14 md:h-16"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-6">
                <Link to="/es/colegios" className="font-bold text-ember-deep" data-doodle-link="">
                  Lleva AI Makers Lab a tu colegio →
                </Link>
              </div>
            </article>
            <div className="grid gap-6 md:grid-cols-[1.45fr_1fr] md:items-start">
              <article className="p-6 md:p-7 rounded-organic-lg bg-white shadow-stroke animate-on-scroll stagger-2">
                <h3 className="font-display font-normal text-2xl ">Campamento</h3>
                <p className="mt-3 leading-relaxed text-ink-2">
                  Campamentos de día junto al Mediterráneo. Los niños llevan un proyecto de la primera idea al Demo Day
                  en una sola semana.
                </p>
                <p className="mt-5 text-sm font-bold leading-snug text-ink-2">Alicante · Semana Santa · Verano 2027</p>
              </article>
              <article className="relative p-6 md:p-7 rounded-organic-lg bg-white shadow-stroke animate-on-scroll stagger-3">
                <span className="tape tape-b" style={{ top: '-6px', left: 'auto', right: '44px' }}>
                  Próximamente
                </span>
                <h3 className="font-display font-normal text-2xl ">Online</h3>
                <p className="mt-3 leading-relaxed text-ink-2">
                  La experiencia completa de AI Makers Lab, desde casa. Estés donde estés.
                </p>
              </article>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] w-full"
            >
              Apúntate
            </a>
          </div>
        </div>
      </section>
      <section id="who-its-for" className="relative overflow-hidden py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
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
        <div className="relative z-10 max-w-5xl mx-auto">
          <header className="relative z-10 mx-auto max-w-sm text-center">
            <h2 className="font-display font-normal text-4xl leading-tight text-paper">Para quién es</h2>
            <p className="mx-auto mt-3 text-lg leading-relaxed text-paper/70">
              Niños de 7 a 14 años.
              <br />
              No hace falta experiencia.
            </p>
          </header>
          <div className="mx-auto mt-12 grid max-w-5xl gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:items-start lg:gap-10">
            <figure className="min-w-0 rounded-organic-sm bg-paper p-3 pb-5 shadow-[0_6px_0_rgba(22,17,14,0.35)] lg:mt-0 rotate-tilt-a">
              <div className="overflow-hidden rounded-organic-sm bg-plum-deep">
                <img
                  src="/blog/creator-drawing-to-ai.jpg"
                  alt="Dibuja primero. La pantalla parte de su dibujo, no de una idea de la máquina."
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: '50% 35%' }}
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="font-display text-3xl leading-none text-ink">7–9 años</p>
                <p className="mt-2 leading-snug text-ink-2">
                  Se inician en la IA y aprenden a dirigirla con la voz y la tableta.
                </p>
              </figcaption>
            </figure>
            <figure className="min-w-0 rounded-organic-sm bg-paper p-3 pb-5 shadow-[0_6px_0_rgba(22,17,14,0.35)] lg:mt-10 rotate-tilt-b">
              <div className="overflow-hidden rounded-organic-sm bg-plum-deep">
                <img
                  src="/ai-kids-club/band-9-12-b.webp"
                  alt="Construyendo un juego en el portátil."
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="font-display text-3xl leading-none text-ink">9–12 años</p>
                <p className="mt-2 leading-snug text-ink-2">
                  Pasan de la tableta al ordenador y van más allá de lo básico.
                </p>
              </figcaption>
            </figure>
            <figure className="min-w-0 rounded-organic-sm bg-paper p-3 pb-5 shadow-[0_6px_0_rgba(22,17,14,0.35)] lg:mt-3 sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto rotate-tilt-a">
              <div className="overflow-hidden rounded-organic-sm bg-plum-deep">
                <img
                  src="/ai-kids-club/band-14-16.webp"
                  alt="Los mayores del grupo, un portátil cada uno."
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                  style={{ objectPosition: '50% 50%' }}
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="font-display text-3xl leading-none text-ink">12–14 años</p>
                <p className="mt-2 leading-snug text-ink-2">
                  Entienden la IA a fondo y construyen proyectos más complejos.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="story" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid min-w-0 gap-10 md:grid-cols-[7fr_5fr] md:gap-16">
            <div className="min-w-0">
              <h2 className="font-display font-normal text-2xl md:text-3xl text-balance">Nuestra historia</h2>
              <div className="mt-6 grid max-w-[58ch] gap-5 text-lg leading-relaxed text-ink-2">
                <p>
                  Somos Brian y Ariana: él, líder en tecnología y educador en IA, con trayectoria en Etsy, Bumble y
                  Udacity; ella, data scientist con formación en IA y aprendizaje automático.
                </p>
                <p>
                  También somos padres, y por eso sabemos lo importante que es que los niños aprendan a usar la IA de la
                  forma correcta. Que entiendan qué es y cuáles son sus limitaciones. Que se vean como los directores,
                  usando su propio pensamiento crítico y su imaginación, y no delegándolos en una máquina.
                </p>
                <p>
                  Empezamos AI Makers Lab casi sin querer, como un experimento con nuestros propios hijos. Tanta gente
                  nos pidió que lo hiciéramos para ellos que pusimos en marcha un programa piloto presencial, en una
                  torre vigía de piratas convertida en viñedo junto al Mediterráneo. Salió tan bien que ahora lo
                  llevamos a los colegios y al resto del mundo.
                </p>
              </div>
            </div>
            <div className="min-w-0">
              <div className="grid grid-cols-2 gap-5">
                <div className="aspect-square w-full overflow-hidden rounded-organic-md bg-white shadow-stroke rotate-tilt-a">
                  <img
                    src="/summer-camp-2026/brian-greene.webp"
                    alt="Brian Greene"
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: '50% 50%', transform: 'scale(1.16)', transformOrigin: '50% 37%' }}
                  />
                </div>
                <div className="aspect-square w-full overflow-hidden rounded-organic-md bg-white shadow-stroke rotate-tilt-b">
                  <img
                    src="/summer-camp-2026/ariana-miguelez.webp"
                    alt="Ariana Miguélez"
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: '50% 63%', transform: 'scale(1)', transformOrigin: '50% 50%' }}
                  />
                </div>
              </div>
              <figure className="mt-8">
                <img
                  src="/ai-kids-club/torre-juana.jpg"
                  alt="Torre Juana, Alicante"
                  width="768"
                  height="576"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full rounded-organic-md object-cover object-[70%_45%] shadow-stroke"
                />
                <figcaption className="mt-2 flex items-start justify-end gap-2 pr-4 text-ink-3">
                  <span className="font-hand text-xl leading-tight text-right">
                    Todo empezó en una torre vigía de piratas, luego viñedo, hoy hub de IA junto al mar.
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 28 26"
                    width="28"
                    height="26"
                    className="mt-0.5 flex-none -scale-x-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M24 23c-9 1-16-4-18-17" />
                    <path d="M2 10l4-5 4 5" />
                  </svg>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="spark" className="relative  py-14 md:py-20 px-5 md:px-6 bg-plum text-paper  ">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_0.85fr]">
            <div className="min-w-0">
              <h2 className="font-display font-normal text-2xl md:text-3xl text-paper">
                Los niños crean en Spark, nuestra plataforma de aprendizaje con IA
              </h2>
              <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-paper/70">
                Construimos Spark desde cero para programas de IA con niños, y todas las sesiones de AI Makers Lab
                funcionan sobre ella. La usan para crear apps y juegos que funcionan, historias y cómics ilustrados, e
                imágenes.
              </p>
            </div>
            <div className="swipe relative min-w-0 rotate-tilt-b">
              <img
                src="/ai-kids-club/spark-workspace-3d.webp"
                alt="El espacio de trabajo de Spark: un alumno pregunta cómo funciona su juego espacial en 3D, Spark le explica el código y el juego funciona junto al chat"
                width="1600"
                height="1200"
                sizes="(min-width: 768px) 40vw, 100vw"
                loading="lazy"
                decoding="async"
                className="relative z-10 aspect-landscape w-full rounded-organic-lg object-cover shadow-stroke-thick"
              />
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-1">
              <h3 className="font-display font-normal text-xl text-paper">Diseñada para niños</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Una plataforma de aprendizaje con IA creada para niños, con medidas de protección integradas. Los
                instructores crean sus cuentas.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-2">
              <h3 className="font-display font-normal text-xl text-paper">Con supervisión del instructor</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Los instructores guían el aprendizaje y gestionan cómo y cuándo usan Spark los niños.
              </p>
            </article>
            <article className="rounded-organic-lg bg-plum-raised p-6 animate-on-scroll stagger-3">
              <h3 className="font-display font-normal text-xl text-paper">Privada por defecto</h3>
              <p className="mt-2 leading-relaxed text-paper/70">
                Los niños no necesitan cuentas personales de IA. Trabajan dentro de su clase y sus proyectos no son
                públicos salvo que un instructor autorice compartirlos.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="faq" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-9 text-center">FAQ</h2>
          <div data-home-faq="">
            <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué es AI Makers Lab?</span>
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
                    Un programa de educación en IA para niños que aprenden construyendo{' '}
                    <Link
                      to="/es/proyectos"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      proyectos reales
                    </Link>
                    . En nuestros AI Labs aprenden a pensar de forma crítica, entender la IA y dirigirla para crear
                    apps, juegos, cómics e historias. Trabajamos en grupos pequeños, con un instructor que guía el
                    aprendizaje.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Para qué edades es?</span>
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
                  <p>Para niños de 7 a 14 años. Selecciona la edad de tu hijo en el formulario de abajo.</p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Necesitan experiencia previa?</span>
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
                    Los programas en colegios siguen el horario de cada colegio. Nuestros próximos campamentos son en
                    Semana Santa y verano de 2027 en Alicante, y los Labs online llegarán pronto.{' '}
                    <a
                      href="#contact"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      Apúntate
                    </a>{' '}
                    y te avisamos cuando haya fechas.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Recibirá mi hijo atención personalizada?</span>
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
                    Sí. Los grupos son pequeños, así que el instructor sabe qué está construyendo cada niño y puede
                    ayudar en el momento.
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
                    Depende del programa. En los colegios colaboradores se imparte en inglés con apoyo en español o
                    íntegramente en español, según elija el colegio.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Dónde se realiza?</span>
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
                    En colegios colaboradores y en nuestros campamentos en Alicante. Próximamente, también Labs online.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué necesitan traer?</span>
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
                    Depende del programa. En los colegios colaboradores, los dispositivos se acuerdan con el colegio. En
                    cualquier otro programa, te decimos qué necesita tu hijo antes de la primera sesión.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué pasa si mi hijo falta a una sesión?</span>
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
                    Compartiremos materiales y le ayudaremos a ponerse al día. El formato basado en proyectos permite
                    retomar donde lo dejaron.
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
                    Cada colegio fija el precio de su programa. Los precios de los próximos campamentos y Labs online se
                    publicarán cuando se anuncien.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿En qué se diferencia de la robótica?</span>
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
                    La{' '}
                    <Link
                      to="/es/robotica-vs-ia-para-ninos"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      robótica
                    </Link>{' '}
                    se centra en construir y programar máquinas físicas. En AI Makers Lab los niños aprenden a
                    planificar, dirigir a la IA, evaluar lo que produce y mejorarlo con sus propias apps, juegos, cómics
                    e historias. Practican una forma de pensar y un criterio que pueden aplicar con distintas
                    herramientas de IA.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Es solo más tiempo de pantalla?</span>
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
                    Esto es crear, no consumir. Los niños construyen{' '}
                    <Link
                      to="/es/proyectos"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      proyectos reales
                    </Link>
                    : juegos, historias, apps. No están navegando ni viendo vídeos. Es la diferencia entre tocar el
                    piano y escuchar música.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué pasa después del programa?</span>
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
                    Los niños conservan lo que crean. Pueden seguir aprendiendo en otros Labs y campamentos, con
                    proyectos más ambiciosos a medida que ganan experiencia. Pregúntanos por el próximo grupo
                    disponible.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Podéis hacerlo en nuestro colegio?</span>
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
                    Sí. Llevamos el programa{' '}
                    <Link
                      to="/es/colegios"
                      className="font-bold text-ember-deep underline underline-offset-2 transition-colors hover:text-ember-hover"
                    >
                      dentro del colegio
                    </Link>
                    : en su horario, con el tamaño de grupo que decide el centro, y las plazas las gestiona el colegio.
                    Se imparte en inglés o íntegramente en español, según lo que prefiera el centro. Ahora mismo
                    funciona en El Valle y en King's College.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-ember-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Puedo llevar AI Makers Lab a mi ciudad?</span>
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
                    Nos encantaría hablarlo. Ya estamos en conversaciones con gente que quiere llevar AI Makers Lab a su
                    zona, y lo estamos definiendo con ellos. Si es tu caso, escríbenos a info@aikidsclub.org y cuéntanos
                    cómo es tu ciudad.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="relative  py-16 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="rounded-organic-xl bg-white p-7 text-center shadow-stroke md:p-10 animate-on-scroll">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-ember-deep">Colegios y partners</p>
            <h2 data-underline-host="partners" className="relative font-display font-normal text-2xl md:text-3xl mt-4">
              <DrawnUnderline
                hostSelector="[data-underline-host='partners']"
                signature="Lleva AI Makers Lab a tu colegio"
              />
              Lleva AI Makers Lab{' '}
              <span data-underline-target="true" className="relative z-10">
                a tu colegio
              </span>
            </h2>
            <p className="mx-auto mb-7 mt-4 max-w-xl leading-relaxed text-ink-2">
              Ofrecemos extraescolares y talleres de IA dentro de colegios, y colaboramos con academias y campamentos
              que quieren llevar AI Makers Lab a su ciudad. Descubre el programa completo, el modelo de seguridad y
              proyectos reales de alumnos.
            </p>
            <Link
              to="/es/colegios"
              className="inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] "
            >
              Ver el programa para colegios
            </Link>
          </div>
        </div>
      </section>
      <ContactForm lang="es" source="contact-form" surface="plum" />
    </main>
  )
}

export default function HomePage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
