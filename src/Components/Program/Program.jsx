import React from 'react'
import './Program.css'
import Heading from '../Heading/Heading'

function Program() {
  const program_section = [
    {
      img: 'edusity_assets/program-1.png',
      icon: 'edusity_assets/program-icon-1.png',
      degree: 'Graduation Degree'
    },
    {
      img: 'edusity_assets/program-2.png',
      icon: 'edusity_assets/program-icon-2.png',
      degree: 'Graduation Degree'
    },
    {
      img: 'edusity_assets/program-3.png',
      icon: 'edusity_assets/program-icon-3.png',
      degree: 'Graduation Degree'
    }
  ]
  return (
    <>
      <div className="Program">
        <Heading heading='What We Offer' subheading='Our Program' />
        <div className="container">
          {
            program_section.map((item, index) => {
              return (
                <div className="Program_section" key={index}>
                  <img src={item.img} alt="edusity_assets" />
                  <div className="content">
                    <img src={item.icon} alt="icon" />
                    <h4>{item.degree}</h4>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default Program