import React from 'react'
import Button from '../../Button'
import './Hero.css'


function Hero() {
    return (
        <>
            <div className="Hero">
                <div className="content">
                    <h1>We Ensure Better Education for a  better world</h1>
                    <p>Our cutting edge curriculum is designed to empower students with the knowledge</p>
                    <Button title='Explore More' bgcolor='bgwhite' color='textBlack'/>
                </div>
            </div>
        </>
    )
}

export default Hero