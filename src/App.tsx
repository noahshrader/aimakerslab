import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { PAGE_PATHS, type PageKey } from '@/i18n/routes'
import Layout from '@/layout/Layout'
import type { Lang } from '@/lib/lang'

const page = {
  home: lazy(() => import('@/pages/HomePage')),
  about: lazy(() => import('@/pages/AboutPage')),
  schools: lazy(() => import('@/pages/SchoolsPage')),
  camp: lazy(() => import('@/pages/CampPage')),
  afterSchool: lazy(() => import('@/pages/AfterSchoolPage')),
  demoDay: lazy(() => import('@/pages/DemoDayPage')),
  hackathon: lazy(() => import('@/pages/HackathonPage')),
  partners: lazy(() => import('@/pages/PartnersPage')),
  privacy: lazy(() => import('@/pages/PrivacyPage')),
  robotics: lazy(() => import('@/pages/RoboticsPage')),
  projects: lazy(() => import('@/pages/projects/ProjectsIndexPage')),
  blog: lazy(() => import('@/pages/blog/BlogIndexPage')),
} satisfies Record<PageKey, React.LazyExoticComponent<React.ComponentType>>

const ProjectPage = lazy(() => import('@/pages/projects/ProjectPage'))
const PlayPage = lazy(() => import('@/pages/projects/PlayPage'))
const BlogPostPage = lazy(() => import('@/pages/blog/BlogPostPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const LANGS: Lang[] = ['en', 'es']
const pageKeys = Object.keys(PAGE_PATHS) as PageKey[]

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Layout />}>
          {LANGS.flatMap((lang) => {
            const Projects = PAGE_PATHS.projects[lang]
            const Blog = PAGE_PATHS.blog[lang]
            return [
              ...pageKeys.map((key) => {
                const Page = page[key]
                return <Route key={`${lang}-${key}`} path={PAGE_PATHS[key][lang]} element={<Page />} />
              }),
              <Route key={`${lang}-project`} path={`${Projects}/:slug`} element={<ProjectPage />} />,
              <Route key={`${lang}-play`} path={`${Projects}/:slug/play`} element={<PlayPage />} />,
              <Route key={`${lang}-post`} path={`${Blog}/:slug`} element={<BlogPostPage />} />,
            ]
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
