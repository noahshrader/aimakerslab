import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'

const META = {
  en: {
    title: 'Privacy & Legal Notice | AI Makers Lab',
    description:
      'AI Makers Lab privacy policy and legal notice: what data we collect, how we use it, and how to exercise your rights.',
    path: '/privacy',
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
        '@type': 'WebPage',
        name: 'Privacy & Legal Notice | AI Makers Lab',
        description:
          'AI Makers Lab privacy policy and legal notice: what data we collect, how we use it, and how to exercise your rights.',
        url: 'https://aimakerslab.org/privacy',
        inLanguage: 'en-US',
      },
    ],
  },
  es: {
    title: 'Privacidad y aviso legal | AI Makers Lab',
    description:
      'Política de privacidad y aviso legal de AI Makers Lab: qué datos recogemos, para qué los usamos y cómo ejercer tus derechos.',
    path: '/es/privacidad',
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
        '@type': 'WebPage',
        name: 'Privacidad y aviso legal | AI Makers Lab',
        description:
          'Política de privacidad y aviso legal de AI Makers Lab: qué datos recogemos, para qué los usamos y cómo ejercer tus derechos.',
        url: 'https://aimakerslab.org/es/privacidad',
        inLanguage: 'es-ES',
      },
    ],
  },
}

function En() {
  return (
    <main>
      <section className="py-20 px-6 bg-paper">
        <div className="max-w-6xl mx-auto page-column page-column--narrow">
          <h1 className="mb-2 font-display text-3xl md:text-4xl font-normal text-ink">Privacy & Legal Notice</h1>
          <p className="mb-10 text-sm text-ink-3">Last updated: November 4, 2026</p>
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Who is responsible</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  AI Makers Lab is a service of Ludica Labs, S.L. (NIF B05789417), which is responsible for your data
                  and owns this site. Address: AI Makers Lab, Av. Pintor Pérez Gil 16, 03540 Alicante, Spain. Email:
                  info@aikidsclub.org.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">What data we collect</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Contact and signup forms: parent name, child name, grade level, email, and phone (optional).
                </p>
                <p className="text-ink-2 leading-relaxed">
                  School and operator forms: contact details, organization, role, location, and the information you
                  include in your enquiry.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Camp form: child name, emergency contact, swimming preference, and any health or care information
                  provided by their parent or guardian, including allergies or intolerances.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Communications: if you write to us by email, we process the contact details you share so we can reply.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Web analytics: we use Vercel Web Analytics, which is cookieless and collects only aggregate visit
                  data. It does not identify you personally, which is why this site needs no cookie banner.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">How we use it</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  To respond to your request and manage enrollment (basis: the pre-contractual steps you ask us to take
                  by sending the form, art. 6(1)(b) GDPR), and to communicate with you about programs you have requested
                  or joined (basis: the contractual relationship).
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Health information in the camp form is used only to prepare for camp and care for the child during the
                  activity. We process it with the explicit consent of their parent or guardian (art. 9(2)(a) GDPR).
                </p>
                <p className="text-ink-2 leading-relaxed">
                  We do not send unsolicited advertising, sell data, or build profiles.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Children</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Data about children always comes from their parents or guardians; we never collect it directly from
                  kids through this site.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  During programs, kids use Spark, our own supervised AI platform, with classroom accounts that use the
                  minimum data needed, with no advertising and no sale of data.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  We never publish identifiable photos, videos, or projects of a student without their family's explicit
                  consent.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Who we share data with</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Only the providers needed to run the service: Vercel (web hosting and analytics) and Google (form
                  handling and email). Both participate in the EU-U.S. Data Privacy Framework for transfers outside the
                  European Economic Area.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Health and care information is accessible only to the AI Makers Lab team members who need it to
                  prepare for camp and care for the child.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  During programs, Spark relies on AI-model and infrastructure providers (Anthropic, Google, OpenAI, and
                  Cloudflare) solely to deliver the service. These providers do not use the data for advertising.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">How long we keep it</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  For as long as we handle your request or your relationship with the program lasts, and afterward only
                  as needed to meet legal obligations. You can request deletion at any time.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Camp health information is deleted or anonymized when it is no longer needed to prepare, run, and
                  close out the activity, unless we must keep it to meet a legal obligation or address a legal claim.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Your rights</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  You can exercise your rights of access, rectification, deletion, objection, restriction, and
                  portability by writing to info@aikidsclub.org. You may also withdraw consent for health-data
                  processing at any time; withdrawal does not affect processing completed before your request. In Spain
                  you may also file a complaint with the Spanish Data Protection Agency (aepd.es).
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Legal notice</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  The content of this site (text, images, and student projects published with consent) may not be reused
                  without permission. Using the site implies acceptance of these terms.
                </p>
              </div>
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
      <section className="py-20 px-6 bg-paper">
        <div className="max-w-6xl mx-auto page-column page-column--narrow">
          <h1 className="mb-2 font-display text-3xl md:text-4xl font-normal text-ink">Privacidad y aviso legal</h1>
          <p className="mb-10 text-sm text-ink-3">Última actualización: 4 de noviembre de 2026</p>
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Quién es el responsable</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  AI Makers Lab es un servicio de Ludica Labs, S.L. (NIF B05789417), responsable de tus datos y titular
                  de este sitio. Dirección: AI Makers Lab, Av. Pintor Pérez Gil 16, 03540 Alicante. Email:
                  info@aikidsclub.org.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Qué datos recogemos</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Formularios de contacto e inscripción: nombre del padre/madre, nombre del alumno, curso, email y
                  teléfono (opcional).
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Formularios para colegios y operadores: datos de contacto, organización, cargo, ubicación y la
                  información que incluyas en tu consulta.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Formulario de campamento: nombre del menor, contacto de emergencia, preferencia de baño y la
                  información de salud o cuidados que facilite su padre, madre o tutor, incluidas alergias o
                  intolerancias.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Comunicaciones: si nos escribes por email, tratamos los datos de contacto que nos facilites para
                  responderte.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Analítica web: usamos Vercel Web Analytics, que no utiliza cookies y recoge únicamente datos agregados
                  de visitas. No te identifica personalmente y por eso este sitio no necesita banner de cookies.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Para qué usamos los datos</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Para responder a tu solicitud y gestionar la plaza (base: las medidas precontractuales que nos pides
                  al enviar el formulario, art. 6.1.b RGPD) y para comunicarnos contigo sobre los programas que has
                  solicitado o contratado (base: la relación contractual).
                </p>
                <p className="text-ink-2 leading-relaxed">
                  La información de salud del formulario de campamento se usa únicamente para preparar el campamento y
                  cuidar del menor durante la actividad. La tratamos con el consentimiento explícito de su padre, madre
                  o tutor (art. 9.2.a RGPD).
                </p>
                <p className="text-ink-2 leading-relaxed">
                  No enviamos publicidad no solicitada, no vendemos datos y no elaboramos perfiles.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Menores</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Los datos de menores siempre nos los facilitan sus padres o tutores; nunca los recogemos directamente
                  de los niños a través de este sitio.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Durante los programas, los niños usan Spark, nuestra plataforma de IA supervisada, con cuentas de aula
                  que usan los datos mínimos necesarios, sin publicidad y sin venta de datos.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  No publicamos fotos, vídeos ni proyectos identificables de un alumno sin el consentimiento expreso de
                  su familia.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Con quién compartimos datos</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Solo con los proveedores necesarios para operar el servicio: Vercel (alojamiento web y analítica) y
                  Google (gestión de formularios y correo). Ambos participan en el EU-U.S. Data Privacy Framework para
                  las transferencias fuera del Espacio Económico Europeo.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  La información de salud y cuidados solo es accesible para las personas de AI Makers Lab que la
                  necesitan para preparar y cuidar al menor durante el campamento.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Durante los programas, Spark utiliza proveedores de modelos de IA e infraestructura (Anthropic,
                  Google, OpenAI y Cloudflare) únicamente para prestar el servicio. Estos proveedores no usan los datos
                  para publicidad.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Cuánto tiempo los conservamos</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Mientras gestionamos tu solicitud o dure tu relación con el programa, y después solo lo necesario para
                  cumplir obligaciones legales. Puedes pedir la supresión en cualquier momento.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  La información de salud del campamento se elimina o anonimiza cuando deja de ser necesaria para
                  preparar, realizar y cerrar la actividad, salvo que debamos conservarla para atender una obligación o
                  reclamación legal.
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Tus derechos</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
                  escribiendo a info@aikidsclub.org. También puedes retirar en cualquier momento el consentimiento para
                  tratar la información de salud; la retirada no afecta al tratamiento realizado antes de solicitarla.
                  También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).
                </p>
              </div>
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-normal text-ink">Aviso legal</h2>
              <div className="space-y-3">
                <p className="text-ink-2 leading-relaxed">
                  El contenido de este sitio (textos, imágenes y proyectos de alumnos publicados con consentimiento) no
                  puede reutilizarse sin permiso. El uso del sitio implica la aceptación de estas condiciones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function PrivacyPage() {
  const lang = useLang()
  usePageMeta({ ...META[lang], lang, alternatePath: { en: META.en.path, es: META.es.path } })
  return lang === 'es' ? <Es /> : <En />
}
