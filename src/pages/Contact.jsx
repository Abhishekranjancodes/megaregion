import React from 'react'
import useReveal from '../components/useReveal'
import './Contact.css'

const BASE = import.meta.env.BASE_URL

const nidhya = {
  name: 'Dr. Nidhya Nadarajan Joghee',
  role: 'Senior Manager - Strategy and Programs',
  dept: 'Bengaluru Science and Technology Cluster, IISc',
  linkedin: 'https://www.linkedin.com/in/dr-nidhya-nadarajan-joghee-phd-01902138/',
  email: 'nidhya.nadarajan@bestkc.in',
  photo: '/images/nidhya.jpg',
  initials: 'NJ',
}

function PhotoPlaceholder({ initials, photo }) {
  if (photo) {
    const src = photo.startsWith('http') ? photo : `${BASE}${photo.replace(/^\//, '')}`
    return (
      <div className="contact-photo">
        <img src={src} alt={initials} className="contact-photo__img" />
      </div>
    )
  }
  return (
    <div className="contact-photo contact-photo--placeholder">
      <span>{initials}</span>
    </div>
  )
}

export default function Contact() {
  const r = useReveal(0)
  return (
    <div className="page">
      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">Get in Touch</p>
          <h2 className="section-title">Contact</h2>
          <div className="section-rule" />
          <div ref={r} className="fade-up contact-card">
            <PhotoPlaceholder initials={nidhya.initials} photo={nidhya.photo} />
            <div className="contact-card__body">
              <h3 className="member-name">{nidhya.name}</h3>
              <p className="member-role">{nidhya.role}</p>
              <p className="member-dept">{nidhya.dept}</p>
              <div className="member-links">
                <a href={nidhya.linkedin} target="_blank" rel="noopener noreferrer" className="link-badge">
                  <span className="link-badge__icon">💼</span>LinkedIn
                </a>
                <a href={`mailto:${nidhya.email}`} className="link-badge">
                  <span className="link-badge__icon">✉️</span>{nidhya.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
