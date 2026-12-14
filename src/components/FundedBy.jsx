import React from 'react'
import './FundedBy.css'

const BASE = import.meta.env.BASE_URL

export default function FundedBy() {
  return (
    <section className="funded-by">
      <p className="funded-by__text">Funded by</p>
      <img
        src={`${BASE}images/Klemove_logo.png`}
        alt="HL Klemove"
        className="funded-by__logo"
      />
    </section>
  )
}
