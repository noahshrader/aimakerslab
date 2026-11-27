import { Link, useParams } from 'react-router-dom'
import ContactForm from '@/components/sections/ContactForm'
import Prose from '@/components/Prose'
import { getPost, blogPostPath, type BlogPost } from '@/content/blog'
import { blogBase } from '@/i18n/routes'
import { useLang, type Lang } from '@/lib/lang'
import { usePageMeta, type PageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'
import BlogCta from './BlogCta'

const COPY = {
  en: { by: 'By', blog: 'Blog', notFound: 'Post not found', back: 'Back to the blog' },
  es: { by: 'Por', blog: 'Blog', notFound: 'Artículo no encontrado', back: 'Volver al blog' },
} as const satisfies Record<Lang, Record<string, string>>

function postMeta(lang: Lang, post: BlogPost): PageMeta {
  const other = lang === 'en' ? 'es' : 'en'
  const path = blogPostPath(lang, post.slug)
  return {
    title: post.metaTitle,
    description: post.description,
    path,
    image: post.image,
    lang,
    alternatePath: {
      [lang]: path,
      ...(post.alternateSlug ? { [other]: blogPostPath(other, post.alternateSlug) } : {}),
    },
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        author: { '@type': 'Person', name: post.author },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        datePublished: post.date,
        inLanguage: lang,
        mainEntityOfPage: SITE.url + path,
        image: SITE.url + post.image,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: COPY[lang].blog, item: SITE.url + blogBase(lang) },
          { '@type': 'ListItem', position: 2, name: post.category },
        ],
      },
    ],
  }
}

export default function BlogPostPage() {
  const lang = useLang()
  const { slug = '' } = useParams()
  const copy = COPY[lang]
  const post = getPost(lang, slug)

  usePageMeta(post ? postMeta(lang, post) : { title: `${copy.notFound} | ${SITE.name}`, noindex: true, lang })

  if (!post) {
    return (
      <section className="bg-paper px-5 pb-20 pt-28 md:px-6">
        <div className="mx-auto max-w-[720px]">
          <h1 className="mb-6 font-display text-4xl font-normal text-ink md:text-5xl">{copy.notFound}</h1>
          <Link
            to={blogBase(lang)}
            className="font-bold text-cobalt-deep transition-colors duration-150 hover:text-cobalt-hover"
          >
            {copy.back}
          </Link>
        </div>
      </section>
    )
  }

  const heroClass = post.imageWide
    ? 'mb-10 aspect-wide w-full rounded-organic-lg object-cover shadow-card'
    : 'mb-10 h-auto w-full rounded-organic-lg shadow-card'

  return (
    <>
      <section className="bg-paper px-5 pb-12 pt-28 md:px-6">
        <div className="mx-auto max-w-[720px]">
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs uppercase tracking-[0.18em] text-ink-3">
            <Link to={blogBase(lang)} className="text-cobalt-deep transition-colors duration-150 hover:text-cobalt-hover">
              {copy.blog}
            </Link>
            <span className="mx-2" aria-hidden="true">
              &gt;
            </span>
            <span>{post.category}</span>
          </nav>
          <div className="mb-4 flex flex-wrap items-center gap-x-2 font-mono text-xs uppercase tracking-[0.18em] text-cobalt-deep">
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden="true">·</span>
            <span>{post.category}</span>
          </div>
          <h1 className="mb-5 font-display text-4xl font-normal text-ink md:text-5xl">{post.title}</h1>
          <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-ink-3">
            <span>
              {copy.by} {post.author}
            </span>
          </div>
          <img src={post.image} alt={post.imageAlt} className={heroClass} loading="eager" decoding="async" />
        </div>
      </section>
      <section className="bg-paper px-5 pb-20 md:px-6">
        <Prose as="article" className="blog-prose prose mx-auto" html={post.body} />
      </section>
      {post.cta && <BlogCta lang={lang} background="bg-paper" withSchoolsLink />}
      <ContactForm lang={lang} source={blogPostPath(lang, post.slug)} />
    </>
  )
}
