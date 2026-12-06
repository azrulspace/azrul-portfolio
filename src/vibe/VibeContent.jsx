import React from 'react'
import ButtonPrimary from '../../framer/button-primary.jsx'
import HeroSectionWorks from '../../framer/hero-section-works.jsx'
import { PortfolioHero } from '../PortfolioHero.jsx'
import VibeTechMarquee from './VibeTechMarquee.jsx'
import GithubContributions from './GithubContributions.jsx'
import { vibeProjects } from './projects.js'
import './vibe.css'

const vibeHeroCopy = {
  title: 'From design to working products',
  description: 'Explore interactive projects I designed and built with AI assistance.',
}

function StructuralGrid({ children, className = '', ...props }) {
  return <section {...props} className={`vibe-frame vibe-structural-grid ${className}`}>{children}</section>
}

function ProjectBrand({ name, logo, logoSize }) {
  if (logo) return <img className="vibe-brand-logo" src={logo} alt="" width={logoSize?.width} height={logoSize?.height} />
  if (!name.startsWith('Ledgerly')) return <span className="ledgerly-brand">{name}</span>
  return <span className="ledgerly-brand"><span className="ledgerly-mark" aria-hidden="true"><i /><i /><i /></span>{name}</span>
}

function ProjectImage({ screen, loading }) {
  return <img src={screen.image} alt={screen.alt} width={screen.width} height={screen.height} loading={loading} />
}

function VibeProjectCard({ project }) {
  const titleId = React.useId()
  if (project.comingSoon) return (
    <article className="vibe-project-cell">
      <div className="vibe-card vibe-card-soon" role="group" aria-labelledby={titleId}>
        <div className="vibe-card-art">
          <ProjectBrand name={project.name} />
        </div>
        <div className="vibe-card-copy">
          <p className="vibe-muted">{project.category}</p>
          <div className="vibe-card-title">
            <h3 id={titleId}>{project.name}</h3>
          </div>
          <p>{project.summary}</p>
        </div>
      </div>
    </article>
  )
  return (
    <article className="vibe-project-cell">
      <a className="vibe-card" href={project.path} aria-labelledby={titleId}>
        <div className="vibe-card-art">
          <ProjectBrand name={project.name} logo={project.logo} logoSize={project.logoSize} />
          <ProjectImage screen={project.cover ?? project.screens[0]} />
        </div>
        <div className="vibe-card-copy">
          <p className="vibe-muted">{project.category} · {project.technology}</p>
          <div className="vibe-card-title">
            <h3 id={titleId}>{project.name}</h3>
            <span aria-hidden="true">↗</span>
          </div>
          <p>{project.summary}</p>
        </div>
      </a>
    </article>
  )
}

function VibeIndex({ breakpoint }) {
  return (
    <>
      <PortfolioHero className="vibe-intro">
        <HeroSectionWorks
          variant={breakpoint}
          style={{ width: '100%' }}
          showBadge={false}
          copy={vibeHeroCopy}
          action={<ButtonPrimary className="vibe-explore" link="#vibe-projects" changeLabel="Explore projects" style={{ width: '190px' }} />}
          gallery={<VibeTechMarquee />}
        />
      </PortfolioHero>

      <StructuralGrid id="vibe-projects" aria-labelledby="vibe-projects-title">
        <div className="vibe-section-heading">
          <h2 id="vibe-projects-title">Vibe projects</h2>
          <p className="vibe-muted">{vibeProjects.length} project{vibeProjects.length !== 1 && 's'}</p>
        </div>
        <div className="vibe-project-grid">
          {vibeProjects.map(project => <VibeProjectCard key={project.name} project={project} />)}
        </div>
        <div className="vibe-projects-baseline" aria-hidden="true" />
      </StructuralGrid>
      <GithubContributions />
    </>
  )
}

function VibeProjectDetail({ project }) {
  return (
    <>
      <PortfolioHero className="vibe-frame vibe-detail-hero">
        <a className="vibe-back" href="/vibe#vibe-projects" onClick={event => {
          // The smooth-scroll layer already called preventDefault for this hash link, so navigate explicitly.
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
          event.preventDefault()
          window.location.assign('/vibe#vibe-projects')
        }}><span aria-hidden="true">←</span> Back to Vibe projects</a>
        <div className="vibe-detail-lead">
          <div>
            <p className="vibe-category">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="vibe-summary">{project.summary}</p>
            <div className="vibe-detail-actions">
              <ButtonPrimary link={project.demoPath} changeLabel="Open live demo" />
              {project.sourceUrl ? (
                <a className="vibe-source-button" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <img src="/images/vibe-stack/github.svg" alt="" /> View on GitHub
                </a>
              ) : (
                <button className="vibe-source-button" type="button" disabled title="Source code is not yet available on GitHub">
                  <img src="/images/vibe-stack/github.svg" alt="" /> View on GitHub
                </button>
              )}
            </div>
          </div>
          <div className="vibe-brand-panel" aria-hidden="true"><ProjectBrand name={project.name} logo={project.logo} logoSize={project.logoSize} /></div>
        </div>
      </PortfolioHero>

      <StructuralGrid className="vibe-metadata-frame" aria-label="Project metadata">
        <div className="vibe-metadata-line" aria-hidden="true" />
        <dl className="vibe-metadata">
          {Object.entries(project.metadata).map(([label, value]) => (
            <div className="vibe-metadata-cell" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </StructuralGrid>

      <nav className="vibe-frame vibe-detail-nav" aria-label="On this page">
        <a href="#overview">Overview</a>
        <a href="#walkthrough">UI walkthrough</a>
        <a href="#build-notes">Build notes</a>
      </nav>

      <StructuralGrid id="overview" className="vibe-overview" aria-labelledby="vibe-overview-title">
        <div className="vibe-overview-copy">
          <h2 id="vibe-overview-title">Project overview</h2>
          {project.overview.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="vibe-screen">
          <ProjectImage screen={project.overviewScreen ?? project.screens[0]} />
        </div>
      </StructuralGrid>

      <StructuralGrid id="walkthrough" aria-labelledby="vibe-walkthrough-title">
        <div className="vibe-section-heading">
          <h2 id="vibe-walkthrough-title">UI walkthrough</h2>
          <p className="vibe-muted">{project.screens.length} screens</p>
        </div>
        <div className="vibe-walkthrough-grid">
          {project.screens.map(screen => (
            <figure key={screen.name}>
              <a className="vibe-screen" href={screen.image} aria-label={`View full-size ${screen.name} screenshot`}>
                <ProjectImage screen={screen} loading="lazy" />
                <span className="vibe-expand" aria-hidden="true">↗</span>
              </a>
              <figcaption>
                <h3>{screen.name}</h3>
                <p>{screen.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </StructuralGrid>

      <StructuralGrid id="build-notes" aria-labelledby="vibe-notes-title">
        <div className="vibe-section-heading"><h2 id="vibe-notes-title">Build notes</h2></div>
        <div className="vibe-notes-grid">
          {project.buildNotes.map(note => (
            <div key={note.title}><h3>{note.title}</h3><p>{note.text}</p></div>
          ))}
        </div>
      </StructuralGrid>
      <GithubContributions />
      <div className="vibe-frame vibe-detail-end" aria-hidden="true" />
    </>
  )
}

export default function VibeContent({ project, breakpoint }) {
  return project ? <VibeProjectDetail project={project} /> : <VibeIndex breakpoint={breakpoint} />
}
