import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Programs from './components/Programs'
import CampusLife from './components/CampusLife'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Programs/>
      <CampusLife/>
      <Footer/>
    </div>
  )
}

export default App
