import DemoDay from '@/components/sections/DemoDay'
import { PAGE_PATHS } from '@/i18n/routes'
import { useLang, type Lang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'

const META = {
  en: {
    title: `Demo Day at ${SITE.name} Alicante | Real AI Projects by Kids`,
    description: `See projects built by ${SITE.name} students in Alicante: games, apps, creative AI projects, and startup-style presentations from Demo Day at Torre Juana.`,
  },
  es: {
    title: `Demo Day en ${SITE.name} Alicante | Proyectos reales de IA creados por niños`,
    description: `Mira proyectos creados por alumnos de ${SITE.name} en Alicante: juegos, apps, proyectos creativos con IA y presentaciones tipo startup en Torre Juana.`,
  },
} as const satisfies Record<Lang, { title: string; description: string }>

const ORG_COPY = {
  en: {
    description:
      'AI education for kids ages 7 to 14: we teach them to understand and use AI responsibly, in partner schools, online, and at camps.',
    catalog: `${SITE.name} programs`,
    offers: [
      { name: 'AI programs for schools', path: '/schools' },
      { name: 'AI camps', path: '/ai-summer-camp-alicante' },
      { name: 'Online AI Labs', path: '/#program' },
    ],
    spark: 'Spark, our own supervised AI platform where kids create apps, games, comics, and stories.',
    audience: 'Kids ages 7 to 14',
  },
  es: {
    description:
      'Educación en IA para niños de 7 a 14 años: les enseñamos a entender y usar la IA de forma responsable, en colegios, online y en campamentos.',
    catalog: `Programas de ${SITE.name}`,
    offers: [
      { name: 'Programas de IA para colegios', path: '/es/colegios' },
      { name: 'Campamentos de IA', path: '/es/campamento-ia-alicante' },
      { name: 'Extraescolar de IA en colegios de Alicante', path: '/es/extraescolares-alicante' },
      { name: 'Labs de IA online', path: '/es#program' },
    ],
    spark: 'Spark, nuestra propia plataforma de IA supervisada donde los niños crean apps, juegos, cómics e historias.',
    audience: 'Niños de 7 a 14 años',
  },
} as const satisfies Record<Lang, unknown>

function organizationGraph(lang: Lang) {
  const copy = ORG_COPY[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        description: copy.description,
        url: SITE.url,
        founder: { '@type': 'Person', name: 'Brian Greene' },
        email: SITE.email,
        telephone: SITE.phone,
        sameAs: [SITE.social.youtube, SITE.social.instagram, SITE.social.tiktok],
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
          name: copy.catalog,
          itemListElement: copy.offers.map((offer) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: offer.name, url: SITE.url + offer.path },
          })),
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE.url}/#spark`,
        name: 'Spark',
        url: 'https://spark.aikidsclub.org',
        description: copy.spark,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        publisher: { '@id': `${SITE.url}/#organization` },
        audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: copy.audience },
      },
    ],
  }
}

export default function DemoDayPage() {
  const lang = useLang()
  usePageMeta({
    ...META[lang],
    lang,
    path: PAGE_PATHS.demoDay[lang],
    alternatePath: PAGE_PATHS.demoDay,
    image: '/blog/demo-day-june-2026-opening.jpg',
    jsonLd: [organizationGraph(lang)],
  })
  return <DemoDay lang={lang} />
}
