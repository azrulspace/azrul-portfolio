import React from 'react'

export function PortfolioHero({ className = '', children, ...props }) {
  return (
    <section {...props} className={`portfolio-section ${className}`.trim()}>
      {children}
    </section>
  )
}
