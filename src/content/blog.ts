import type { Lang } from '@/lib/lang'
import en from './blog/posts.en.json'
import es from './blog/posts.es.json'

export interface BlogPost {
  slug: string
  title: string
  metaTitle: string
  description: string
  /** ISO date, e.g. "2026-05-23". */
  date: string
  /** Date as displayed in the post's language. */
  dateLabel: string
  category: string
  author: string
  image: string
  imageAlt: string
  imageWide: boolean
  /** Whether the post ends with the sign-up call to action section. */
  cta: boolean
  /** Slug of the same post in the other language. */
  alternateSlug: string | null
  /** Sanitized HTML. */
  body: string
}

const POSTS: Record<Lang, BlogPost[]> = { en, es }

export { blogAlternatePath, blogPostPath } from './blogAlternate'

/** Posts for a language, newest first. */
export function getPosts(lang: Lang): BlogPost[] {
  return POSTS[lang]
}

export function getPost(lang: Lang, slug: string): BlogPost | undefined {
  return POSTS[lang].find((post) => post.slug === slug)
}
