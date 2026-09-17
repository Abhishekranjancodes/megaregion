import React from 'react'
import useReveal from '../components/useReveal'
import './Contact.css'

export default function Contact() {
  const r = useReveal(0)
  return (
    <div className="page">
      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">Get in Touch</p>
          <h2 className="section-title">Contact</h2>
          <div className="section-rule" />
          <p ref={r} className="fade-up contact__placeholder">
            Contact information coming soon.
          </p>
        </div>
      </section>
    </div>
  )
}
