import { Link } from 'react-router-dom'
import ContactForm from '@/components/sections/ContactForm'
import { blogPostPath, getPosts } from '@/content/blog'
import { blogBase } from '@/i18n/routes'
import { useLang, type Lang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'
import BlogCta from './BlogCta'

const COPY = {
  en: {
    title: `${SITE.name} Blog | AI, Coding, and Technology for Kids in Alicante`,
    description:
      'Guides and stories about AI, coding, and technology for kids in Alicante: what children can build with AI, how classes work, and what parents should know.',
    heading: 'Blog',
    intro: `Stories from ${SITE.name}: what our Builders make and what we learn along the way.`,
  },
  es: {
    title: `Blog de ${SITE.name} | IA, programación y tecnología para niños en Alicante`,
    description:
      'Guías e historias sobre IA, programación y tecnología para niños en Alicante: qué pueden construir los niños con IA, cómo son las clases y qué deben saber los padres.',
    heading: 'Blog',
    intro: `Historias de ${SITE.name}: lo que construyen nuestros Builders y lo que aprendemos por el camino.`,
  },
} as const satisfies Record<Lang, Record<string, string>>

export default function BlogIndexPage() {
  const lang = useLang()
  const copy = COPY[lang]
  const posts = getPosts(lang)

  usePageMeta({
    title: copy.title,
    description: copy.description,
    path: blogBase(lang),
    alternatePath: { en: blogBase('en'), es: blogBase('es') },
    lang,
  })

  return (
    <>
      <section className="bg-paper px-5 pb-10 pt-28 md:px-6">
        <div className="mx-auto max-w-[720px]">
          <h1 className="mb-3 font-display text-4xl font-normal text-ink md:text-5xl">{copy.heading}</h1>
          <p className="max-w-2xl text-lg leading-[1.6] text-ink-2">{copy.intro}</p>
        </div>
      </section>
      <section className="bg-paper px-5 pb-20 md:px-6">
        <div className="mx-auto max-w-[720px] border-t border-ink/15">
          {posts.map((post, index) => {
            const variant = index % 2 === 0 ? 'a' : 'b'
            return (
              <Link
                key={post.slug}
                to={blogPostPath(lang, post.slug)}
                className="group flex flex-col items-start gap-5 border-b border-ink/15 py-8 text-ink md:flex-row md:gap-7 md:py-10"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-x-2 font-mono text-xs uppercase tracking-[0.18em] text-ember-deep">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.category}</span>
                  </div>
                  <h2 className="font-display text-2xl font-normal leading-tight text-ink [&>span]:inline">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-base leading-[1.6] text-ink-2">{post.description}</p>
                </div>
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className={`order-first aspect-photo w-full flex-none object-cover shadow-stroke md:order-none md:w-[340px] rounded-organic-blob-${variant} rotate-tilt-${variant}`}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            )
          })}
        </div>
      </section>
      <BlogCta lang={lang} background="bg-linen" />
      <ContactForm lang={lang} source={blogBase(lang)} />
    </>
  )
}
