import React from 'react'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { Equipment } from './components/Equipment'
import { SprayerRepair } from './components/SprayerRepair'
import { SpareParts } from './components/SpareParts'
import { About } from './components/About'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Equipment />
      <SprayerRepair />
      <SpareParts />
      <About />
      <Contacts />
      <Footer />
    </div>
  )
}

export default App
