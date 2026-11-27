import { Link } from 'react-router-dom'
import ContactForm from '@/components/sections/ContactForm'
import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'About AI Makers Lab | Our story and FAQ',
    description:
      'Meet the founders of AI Makers Lab and get answers to common questions about ages, schedule, price and how our AI programs for kids work.',
    path: '/about',
    jsonLd: [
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
    title: 'Sobre AI Makers Lab | Nuestra historia y preguntas frecuentes',
    description:
      'Conoce a los fundadores de AI Makers Lab y resuelve tus dudas sobre edades, horarios, precio y cómo funcionan nuestros programas de IA para niños.',
    path: '/es/acerca',
    jsonLd: [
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
      <section id="story" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid min-w-0 gap-10 md:grid-cols-[7fr_5fr] md:gap-16">
            <div className="min-w-0">
              <h1 className="font-display font-normal text-2xl md:text-3xl text-balance">Our story</h1>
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
      <section id="faq" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-9 text-center">FAQ</h2>
          <div data-home-faq="">
            <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What is AI Makers Lab?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      real projects
                    </Link>
                    . In our AI Labs, children learn to think critically, understand AI, and direct it to make apps,
                    games, comics and stories. We teach in small groups, with an instructor guiding the learning.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What ages is this good for?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Do kids need prior experience?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      Demo Day
                    </Link>
                    .
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What's the schedule?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      Sign up
                    </a>{' '}
                    and we'll tell you when dates are set.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Will my child get individual attention?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What language is it taught in?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Where does it take place?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What do kids need to bring?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What if my child misses a session?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">How much does it cost?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">How is this different from robotics?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Is this just more screen time?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      real projects
                    </Link>
                    : games, stories, apps. Not scrolling or watching. It's the difference between playing piano and
                    listening to music.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">What happens after the program?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Can you run this at our school?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">Can I bring AI Makers Lab to my community?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
      <ContactForm lang="en" source="about" surface="night" />
    </main>
  )
}

function Es() {
  return (
    <main style={{ paddingTop: 'calc(env(safe-area-inset-top) + var(--header-h) + 4px)' }} className="relative">
      <section id="story" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid min-w-0 gap-10 md:grid-cols-[7fr_5fr] md:gap-16">
            <div className="min-w-0">
              <h1 className="font-display font-normal text-2xl md:text-3xl text-balance">Nuestra historia</h1>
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
      <section id="faq" className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display font-normal text-2xl md:text-3xl mb-9 text-center">FAQ</h2>
          <div data-home-faq="">
            <div className="rounded-organic-lg bg-white px-5 text-ink shadow-stroke md:px-6">
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué es AI Makers Lab?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Para qué edades es?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Necesitan experiencia previa?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      Demo Day
                    </Link>
                    .
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Cuál es el horario?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      Apúntate
                    </a>{' '}
                    y te avisamos cuando haya fechas.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Recibirá mi hijo atención personalizada?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿En qué idioma se enseña?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Dónde se realiza?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué necesitan traer?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué pasa si mi hijo falta a una sesión?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Cuánto cuesta?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿En qué se diferencia de la robótica?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Es solo más tiempo de pantalla?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
                    >
                      proyectos reales
                    </Link>
                    : juegos, historias, apps. No están navegando ni viendo vídeos. Es la diferencia entre tocar el
                    piano y escuchar música.
                  </p>
                </div>
              </details>
              <details className="group border-t border-ink/15 first:border-t-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Qué pasa después del programa?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Podéis hacerlo en nuestro colegio?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
                      className="font-bold text-cobalt-deep underline underline-offset-2 transition-colors hover:text-cobalt-hover"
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
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-organic-sm py-5 text-left font-display text-xl font-normal text-ink transition-colors hover:text-cobalt-deep focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">¿Puedo llevar AI Makers Lab a mi ciudad?</span>
                  <svg
                    className="ml-4 h-5 w-5 flex-shrink-0 text-cobalt transition-transform group-open:rotate-180"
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
      <ContactForm lang="es" source="about" surface="night" />
    </main>
  )
}

export default function AboutPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
