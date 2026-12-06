import React, { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import layout from './framer-layout.json'
import { pages } from './pages.js'
import { repairLinks } from './links.js'
import { PortfolioHero } from './PortfolioHero.jsx'
import { vibeProjects } from './vibe/projects.js'

const VibeContent = lazy(() => import('./vibe/VibeContent.jsx'))
const LedgerlyDemo = lazy(() => import('./vibe/LedgerlyDemo.jsx'))

const modules = import.meta.glob(['../framer/*.jsx', '../framer-extra/*.{jsx,js}'])
const components = Object.fromEntries(Object.entries(modules).map(([path, load]) => [
  path.split('/').pop().replace(/\.(jsx|js)$/, ''), lazy(load),
]))

export function breakpointForWidth(width) {
  return width >= 1440 ? 'Desktop' : width >= 810 ? 'Tablet' : 'Phone'
}
function subscribe(callback) {
  const queries = [matchMedia('(min-width: 810px)'), matchMedia('(min-width: 1440px)')]
  queries.forEach(query => query.addEventListener('change', callback))
  return () => queries.forEach(query => query.removeEventListener('change', callback))
}
function useBreakpoint() {
  return useSyncExternalStore(subscribe, () => breakpointForWidth(window.innerWidth), () => 'Desktop')
}
function Exported({ spec, style }) {
  const Component = components[spec.component]
  const height = style?.height ?? (spec.component === 'header-section' ? undefined : (spec.height === 'auto' ? undefined : spec.height))
  return <Component {...spec.props} style={{ width: '100%', minWidth: 0, maxWidth: '100%', ...(height ? { height } : {}), ...style }} />
}
function Page({ page, breakpoint, path, project }) {
  const current = page.breakpoints[breakpoint]
  const isVibeIndex = path === '/vibe'
  const isProject = path.startsWith('/project/')
  const hasCaseHeader = isProject || Boolean(project)
  const SmoothScroll = components['smooth-scroll']
  useEffect(() => {
    const update = () => repairLinks(document, path)
    update()
    // Menus and variant changes can introduce new links after the first render.
    const observer = new MutationObserver(update)
    observer.observe(document.getElementById('root'), { childList: true, subtree: true })
    const hash = decodeURIComponent(location.hash.slice(1))
    // Lazy content and images can still be laying out, so keep the hash target in view for a moment.
    let frame, stop = false
    const started = performance.now()
    const settle = () => {
      if (stop || !hash) return
      const target = document.getElementById(hash)
      if (target) target.scrollIntoView({ behavior: 'instant' })
      if (performance.now() - started < 1200) frame = requestAnimationFrame(settle)
    }
    settle()
    const cancel = () => { stop = true; cancelAnimationFrame(frame) }
    addEventListener('wheel', cancel, { once: true, passive: true })
    addEventListener('touchstart', cancel, { once: true, passive: true })
    return () => { cancel(); removeEventListener('wheel', cancel); removeEventListener('touchstart', cancel); observer.disconnect() }
  }, [path, breakpoint])
  return <>
    <SmoothScroll intensity={12} />
    {path === '/' && <div className="header-blur" />}
    <header className={`site-header ${hasCaseHeader ? 'case-header' : ''}`} style={{ top: current.headerTop }}>
      <Exported spec={current.header} style={{ height: hasCaseHeader ? '80px' : undefined }} />
    </header>
    {isVibeIndex || project ? <>
      <main id="main" className="vibe-page">
        <VibeContent project={project} breakpoint={breakpoint} />
      </main>
      <footer className={`vibe-site-footer${project ? ' vibe-detail-footer' : ''}`}>
        <Exported spec={layout['/project/nurri'].breakpoints[breakpoint].sections.find(section => section.component === 'footer-desktop')} />
      </footer>
    </> : <main id="main" className={isProject ? 'case-study' : ''}>
      {current.sections.map((section, index) => {
        const isHero = index === 0 && section.component.startsWith('hero-')
        const Section = isHero ? PortfolioHero : 'section'
        const className = isHero ? undefined : `portfolio-section ${section.component.startsWith('content-details') ? 'case-body' : ''}`
        return <React.Fragment key={section.sourceId}>
          {isProject && section.component === 'footer-desktop' && <div className="back-top"><a href="#main" aria-label="Go to top"><span aria-hidden="true">↑</span> Go to top</a></div>}
          <Section id={section.id} data-source-id={section.sourceId} className={className} style={{ marginTop: section.gap || 0 }}>
            <Exported spec={section} />
          </Section>
        </React.Fragment>
      })}
    </main>}
    {!project && current.panel && <aside className="case-panel" aria-label="On this page" style={{ top: current.panel.top, right: current.panel.right, width: current.panel.width }}><Exported spec={current.panel} style={{ height: 'auto' }} /></aside>}
  </>
}
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const project = vibeProjects.find(project => path === project.path)
  const demoProject = vibeProjects.find(project => path === project.demoPath)
  const page = project ? layout['/project/nurri'] : layout[path]
  const breakpoint = useBreakpoint()
  const title = demoProject ? `${demoProject.name} Demo — Azrul Space` : project ? (project.pageTitle || `${project.name} — Azrul Space`) : pages[path]?.title
  useEffect(() => { document.title = title || 'Page not found — Azrul Space' }, [title])
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    if (!meta || !project?.description) return
    const original = meta.content
    meta.content = project.description
    return () => { meta.content = original }
  }, [project])
  return <div className="site" style={{ background: page?.background || '#fafafa' }}>
    <a className="skip-link" href="#main">Skip to content</a>
    {page || demoProject ? <Suspense fallback={<p className="loading" role="status">Loading portfolio…</p>}>
      {demoProject ? <LedgerlyDemo /> : <Page page={page} breakpoint={breakpoint} path={path} project={project} />}
    </Suspense> : <main id="main" className="not-found"><h1>Page not found</h1><a href="/">Back to home</a></main>}
  </div>
}
