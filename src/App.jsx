import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FundedBy from './components/FundedBy'
import Home from './pages/Home'
import Megaregions from './pages/Megaregions'
import Results from './pages/Results'
import Team from './pages/Team'
import Contact from './pages/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/megaregions" element={<Megaregions />} />
        <Route path="/results" element={<Results />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <FundedBy />
      <Footer />
    </>
  )
}
