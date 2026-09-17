import React from 'react'
import useReveal from '../components/useReveal'
import './Megaregions.css'
import Methodology from './Methodology'

const characteristics = [
  {
    title: 'Polycentric Urban Structure',
    desc: 'Multiple interconnected cities functioning as an integrated economic unit with shared labour markets.',
  },
  {
    title: 'Population & Scale',
    desc: 'Typically exceeding 10 million inhabitants, spanning across administrative boundaries.',
  },
  {
    title: 'Economic Integration',
    desc: 'Deep trade linkages, shared industrial clusters, and unified supply chains across cities.',
  },
  {
    title: 'Transportation Corridors',
    desc: 'Dense networks of highways, railways, and transit systems enabling daily commuter flows.',
  },
]

export default function Megaregions() {
  const rQuote = useReveal(0)

  return (
    <div className="page">
      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">Key Concept</p>
          <h2 className="section-title">What is a Megaregion?</h2>
          <div className="section-rule" />

          <blockquote ref={rQuote} className="fade-up mega__quote">
            A megaregion is a large-scale geographic area encompassing multiple metropolitan areas
            that are linked by economic ties, shared natural resources, transportation networks,
            and cultural commonalities. In the context of South India, urban corridors connecting
            cities like Chennai, Bengaluru, Hyderabad, and Kochi represent an emerging
            megaregional framework.
          </blockquote>

          <div className="mega__grid">
            {characteristics.map((c, i) => (
              <CharCard key={i} title={c.title} desc={c.desc} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>
      <Methodology />
    </div>
  )
}

function CharCard({ title, desc, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up char-card">
      <span className="char-card__dot" />
      <h3 className="char-card__title">{title}</h3>
      <p className="char-card__desc">{desc}</p>
    </div>
  )
}
