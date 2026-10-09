import React from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../components/useReveal'
import './Home.css'

const BASE = import.meta.env.BASE_URL

const institutionLogos = [
  { name: 'BeST Cluster',     file: 'BeST Logo.png' },
  { name: 'IISc Bangalore',   file: 'IISC logo.png' },
  { name: 'IIIT Bangalore',   file: 'iiitb logo.png' },
  { name: 'Klemove',          file: 'Klemove logo.png' },
  { name: 'Web Science Lab',  file: 'wsl logo.jpeg' },
]

const objectives = [
  'Identify and delineate megaregional urban clusters in South India using spatial and demographic data.',
  'Analyze existing transportation networks and assess multi-modal connectivity between major urban centres.',
  'Evaluate commuter flow patterns and intercity mobility dynamics across the identified megaregion.',
  'Propose data-driven policy recommendations for integrated multi-modal transport planning.',
]

export default function Home() {
  const r1 = useReveal(0)
  const r2 = useReveal(100)
  const r3 = useReveal(0)
  const r4 = useReveal(100)

  return (
    <div className="page">

      {/* INSTITUTION LOGOS */}
      <section className="logos-strip">
        <div className="logos-strip__row">
          {institutionLogos.map((inst) => (
            <div key={inst.name} className="logos-strip__item">
              <img
                src={`${BASE}images/${encodeURIComponent(inst.file)}`}
                alt={inst.name}
                className="logos-strip__img"
              />
              <span className="logos-strip__name">{inst.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* HERO */}
      <section className="hero">
        <div className="hero__grid" aria-hidden="true" />
        <div className="hero__inner">
          <h1 className="hero__title">
            Multi-Modal Mobility<br />
            Solutions for <span className="hero__hl">Megaregions</span>
          </h1>
          <p className="hero__sub">Urban Network Analysis for South India</p>
          <p className="">
            <strong></strong>
          </p>
          <Link to="/megaregions" className="hero__cta">
            Explore the research
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
            </svg>
          </Link>
        </div>
      </section>


      {/* ABOUT */}
      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">About the Project</p>
          <h2 className="section-title">Aim &amp; Objectives</h2>
          <div className="section-rule" />
          <div className="about__grid">
            <p ref={r1} className="fade-up about__aim">
              This research investigates the potential of multi-modal mobility solutions to enhance
              urban connectivity within South India's emerging megaregion. By integrating spatial
              analysis, network science, and transportation data, we aim to provide a comprehensive
              framework for understanding and improving intercity mobility in one of the world's
              fastest-growing urban corridors.
            </p>
            <div ref={r2} className="fade-up about__objectives">
              {objectives.map((obj, i) => (
                <div key={i} className="obj-card">
                  <span className="obj-card__num">{i + 1}</span>
                  <p className="obj-card__text">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
