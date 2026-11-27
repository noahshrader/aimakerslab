import { useState } from 'react'
import { Link } from 'react-router-dom'
import ContactForm from '@/components/sections/ContactForm'
import CreamStarfield from '@/components/projects/CreamStarfield'
import { PROJECTS, projectPath, type Project } from '@/content/projects'
import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'

export interface ProjectsGalleryProps {
  lang: Lang
}

const COPY = {
  en: {
    ctaText: 'Sign up',
    title: 'AI Projects Built by Kids',
    subtitle: `${SITE.name} teaches kids to think and build with AI. Try the apps, games, and stories our Builders made.`,
    ctaHeadline: 'Want your kid to build something like this?',
  },
  es: {
    ctaText: 'Apúntate',
    title: 'Proyectos de IA creados por niños',
    subtitle: `${SITE.name} enseña a los niños a pensar y construir con IA. Prueba las apps, juegos e historias que han creado nuestros Builders.`,
    ctaHeadline: '¿Quieres que tu hijo construya algo así?',
  },
} as const satisfies Record<Lang, Record<string, string>>

const TILTED_POSITIONS = [2, 4, 7, 12]
const TILT_PERIOD = 13

const IMAGE_CLASS =
  'object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 h-full w-full'

const CARD_LINK_CLASS =
  'group block h-full overflow-hidden rounded-organic-lg bg-paper shadow-[inset_0_0_0_2.5px_#16110E] transition-[transform,background-color] duration-150 group-hover/card:translate-x-[6px] group-hover/card:translate-y-[6px] group-hover/card:bg-linen motion-reduce:transition-none motion-reduce:group-hover/card:translate-x-0 motion-reduce:group-hover/card:translate-y-0'

const CTA_CLASS =
  'inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07]'

function tiltClass(index: number): string {
  const position = TILTED_POSITIONS.indexOf(index % TILT_PERIOD)
  if (position === -1) return ''
  return position % 2 === 0 ? 'rotate-tilt-a' : 'rotate-tilt-b'
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

function CardImage({ project, priority }: { project: Project; priority: boolean }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-plum-deep">
        <span className="font-display text-3xl font-normal text-paper/70">{initials(project.name)}</span>
      </div>
    )
  }
  return (
    <img
      src={project.galleryImage}
      alt={`${project.name} preview`}
      className={IMAGE_CLASS}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      onError={() => setFailed(true)}
    />
  )
}

interface ProjectCardProps {
  project: Project
  lang: Lang
  index: number
}

function ProjectCard({ project, lang, index }: ProjectCardProps) {
  return (
    <div
      className={`displaces-field group/card relative min-w-0 ${tiltClass(index)} rounded-organic-lg shadow-[6px_6px_0_rgba(22,17,14,0.12)] transition-shadow duration-150 hover:shadow-none motion-reduce:transition-none`}
    >
      <Link to={projectPath(lang, project.slug)} className={CARD_LINK_CLASS}>
        <div className="relative aspect-photo overflow-hidden bg-plum-deep">
          <CardImage project={project} priority={index === 0} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-organic-lg rounded-bl-none rounded-br-none shadow-[inset_0_0_0_2px_rgba(22,17,14,0.85)]"
          />
        </div>
        <div className="border-t-[2.5px] border-ink px-4 pb-4 pt-3">
          <p className="font-display text-lg font-normal leading-tight text-ink transition-colors group-hover:text-ember-hover">
            {project.name}
          </p>
        </div>
      </Link>
    </div>
  )
}

/** The projects index: grid of every project, a sign-up band and the contact form. */
export default function ProjectsGallery({ lang }: ProjectsGalleryProps) {
  const copy = COPY[lang]

  return (
    <div lang={lang}>
      <main>
        <div className="ground-run-paper relative overflow-hidden bg-paper">
          <CreamStarfield />
          <section className="relative z-10 px-6 pb-16 pt-32">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-display font-normal text-4xl md:text-5xl lg:text-6xl displaces-field displaces-field-text mb-3">
                {copy.title}
              </h1>
              <p className="displaces-field displaces-field-text text-lg leading-relaxed text-ink-2">{copy.subtitle}</p>
            </div>
          </section>
          <section className="relative z-10 px-6 pb-16">
            <div className="mx-auto max-w-5xl">
              <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} lang={lang} index={index} />
                ))}
              </div>
            </div>
          </section>
        </div>
        <section className="bg-linen px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display font-normal text-2xl md:text-3xl mb-6">{copy.ctaHeadline}</h2>
            <a href="#contact" className={CTA_CLASS}>
              {copy.ctaText}
            </a>
          </div>
        </section>
      </main>
      <ContactForm lang={lang} source="projects" />
    </div>
  )
}
