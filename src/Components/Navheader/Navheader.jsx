import React, { useEffect, useState } from 'react'
import { Link } from 'react-scroll';
import Button from '../../Button';
import './Navheader.css'

function Navheader() {
  const[fixednav,setfixednav]=useState(false)
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      window.scrollY>150 ?setfixednav(true): setfixednav(false)
    })
  },[])

  const [mobilemenu,setmobilmenu]=useState(false)
  return (
    <>
      <nav className={`Navheader ${fixednav?'dark-nav' : ''}`}>
        <div className="container">


          <div className="logo">
            <Link to='Hero' smooth={true} duration={500}>
              <img src={'edusity_assets/logo.png'} alt="logo" className="" />
            </Link>
          </div>
          <ul className={`${mobilemenu?'': 'hide-mobile-menu'}`} >
            <li>
              <Link to="Hero" smooth={true} duration={500}>Home</Link>
            </li>
            <li>
              <Link to="Program" smooth={true} duration={500}>Program</Link>
            </li>
            <li>
              <Link to="About" smooth={true} duration={500}>About us</Link>
            </li>
            <li>
              <Link to="Gallery" smooth={true} duration={500}>Campus</Link>
            </li>
            <li>
              <Link to="Testimonials" smooth={true} duration={500}>Testimonies</Link>
            </li>
            <li>
              <Link to="Contact" smooth={true} duration={500}>
                <Button type='button' title='Contact us' bgcolor='bgWhite' color='textBlack'/>
              </Link>
            </li>
          </ul>
          <img src={'edusity_assets/menu-icon.png'} className='menu-icon' alt='nenu_icon' onClick={()=>{setmobilmenu(prev=>!prev)}} />
        </div>
      </nav>
    </>
  )
}

export default Navheader