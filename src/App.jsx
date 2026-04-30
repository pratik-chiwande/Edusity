import React from 'react'

import Navheader from './Components/Navheader/Navheader'
import Hero from './Components/Hero/Hero'
import Program from './Components/Program/Program'
import About from './Components/About/About'
import Gallery from './Components/Gallery/Gallery'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'


function App() {
  return (
    <>
      <React.Fragment>
        <Navheader />
        <div style={{background:'rgb(245,245,245)'}}>
        <Hero />
        <Program />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
        <Footer />
        </div>
      </React.Fragment>
    </>
  )
}

export default App