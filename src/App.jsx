import { useState } from 'react'
import Header from './components/Header'

import Hero from './components/Hero'
import DashboardGallery from './components/DashboardGallery'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <DashboardGallery />
      </main>
      <Footer />
    </div>
  )
}

export default App
