import React from 'react'
import './vibe-tech-marquee.css'

const topRow = [
  ['Figma', 'figma'],
  ['pen.dev', 'pen-dev'],
  ['Framer', 'framer'],
  ['Motion', 'motion'],
  ['React', 'react'],
  ['TypeScript', 'typescript'],
  ['Tailwind CSS', 'tailwind-css'],
  ['Next.js', 'next-js'],
]

const bottomRow = [
  ['Codex', 'codex'],
  ['Claude', 'claude'],
  ['Antigravity', 'antigravity'],
  ['Node.js', 'node-js'],
  ['MySQL', 'mysql'],
  ['Python', 'python'],
  ['GitHub', 'github'],
  ['Vercel', 'vercel'],
]

function LogoSet({ logos, duplicate = false }) {
  return (
    <ul className="vibe-tech-set" role="list" aria-hidden={duplicate || undefined}>
      {logos.map(([name, asset]) => (
        <li key={asset} className="vibe-tech-card">
          <img src={`/images/vibe-stack/${asset}.svg`} alt={duplicate ? '' : name} width={56} height={56} />
        </li>
      ))}
    </ul>
  )
}

export default function VibeTechMarquee() {
  return (
    <div className="vibe-tech-marquee">
      <div className="vibe-tech-viewport" role="region" aria-label="Tech stack" tabIndex={0} data-lenis-prevent-horizontal>
        <div className="vibe-tech-track">
          <LogoSet logos={topRow} />
          <LogoSet logos={topRow} duplicate />
        </div>
        <div className="vibe-tech-track vibe-tech-track-reverse">
          <LogoSet logos={bottomRow} />
          <LogoSet logos={bottomRow} duplicate />
          <LogoSet logos={bottomRow} duplicate />
        </div>
      </div>
    </div>
  )
}
