import React from 'react'
import useReveal from '../components/useReveal'
import './Team.css'

const mentor = {
  initials: 'xyz',
  name: 'xyz',
  role: 'xyz',
  dept: 'xyz',
}

const members = [
  { initials: 'A', name: 'Person A', role: 'Principal Investigator', dept: 'Department / Institution' },
  { initials: 'B', name: 'Person B', role: 'Lead Researcher', dept: 'Department / Institution' },
  { initials: 'C', name: 'Person C', role: 'Data & GIS Analysis', dept: 'Department / Institution' },
  { initials: 'D', name: 'Person D', role: 'Network Modelling', dept: 'Department / Institution' },
]

export default function Team() {
  const rMentor = useReveal(0)

  return (
    <div className="page">
      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">People</p>
          <h2 className="section-title">Research Team</h2>
          <div className="section-rule" />

          <div ref={rMentor} className="fade-up mentor-card">
            <div className="avatar avatar--lg">{mentor.initials}</div>
            <div className="member-info">
              <h3 className="member-info__name">{mentor.name}</h3>
              <p className="member-info__role">{mentor.role}</p>
              <p className="member-info__dept">{mentor.dept}</p>
            </div>
          </div>

          <div className="team__grid">
            {members.map((m, i) => (
              <MemberCard key={i} m={m} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function MemberCard({ m, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up team-card">
      <div className="avatar">{m.initials}</div>
      <h4 className="member-info__name">{m.name}</h4>
      <p className="member-info__role">{m.role}</p>
      <p className="member-info__dept">{m.dept}</p>
    </div>
  )
}
