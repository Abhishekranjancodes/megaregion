import React from 'react'
import useReveal from '../components/useReveal'
import './Methodology.css'

const indices = [
  {
    title: 'Weighted Degree',
    label: 'Centrality',
    desc: 'Measures control and influence of node',
    focus: 'Mobility flow strength',
  },
  {
    title: 'Hub & Authority',
    label: 'Connectivity',
    desc: 'Evaluates intercity linkages and corridors',
    focus: 'Network',
  },
  {
    title: 'S-Core Decomposition',
    label: 'Structure',
    desc: 'Identifies hierarchical groupings and core clusters',
    focus: 'Functional areas',
  },
]

export default function Methodology() {
  const rIntro = useReveal(0)

  return (
    <div className="page">
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Three Network Indices Used</h2>
          <div className="section-rule" />

          <p ref={rIntro} className="fade-up method__intro">
            The study applies three complementary network analysis indices to the South Indian
            urban system, each revealing a distinct structural dimension of the megaregion.
            These indices are drawn from the reference paper published in Geo-spatial Information
            Science (2024), originally applied to the Guangdong Province, China.
          </p>

          <div className="method__grid">
            {indices.map((idx, i) => (
              <IndexCard key={i} idx={idx} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function IndexCard({ idx, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up index-card">
      <div className="index-card__head">
        <h3 className="index-card__title">{idx.title}</h3>
      </div>
      <div className="index-card__body">
        <p className="index-card__label">{idx.label}</p>
        <p className="index-card__desc">{idx.desc}</p>
        <p className="index-card__focus"><em>{idx.focus}</em></p>
      </div>
    </div>
  )
}
