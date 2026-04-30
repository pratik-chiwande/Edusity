import React from 'react'
import Heading from '../Heading/Heading'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocation, faPhone, faVoicemail } from '@fortawesome/free-solid-svg-icons'
import './Contact.css'
import { faLetterboxd } from '@fortawesome/free-brands-svg-icons/faLetterboxd'
import { faLocationArrow } from '@fortawesome/free-solid-svg-icons/faLocationArrow'
import { faEnvelopeOpen } from '@fortawesome/free-regular-svg-icons/faEnvelopeOpen'
import Button from '../../Button'
function Contact() {
    return (
        <>
            <div className="Contact">
                <Heading heading='Get in Touch' subheading='CONTACT US' />
                <div className="container">
                    <div className="contact_one">
                        <h2 className='mb-4' style={{ color: 'black' }}>Send us a message <FontAwesomeIcon icon={faEnvelopeOpen} className='icon' style={{ color: 'yellow' }} /></h2>
                        <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
                        <ul>
                            <li><FontAwesomeIcon icon={faEnvelope} className='icon' />Contact@GreatStack.dev</li>
                            <li><FontAwesomeIcon icon={faPhone} className='icon' />0456-7890</li>
                            <li><FontAwesomeIcon icon={faLocationArrow} className='icon' />77 Tambaram,
                                Chennai</li>
                        </ul>
                    </div>
                    <div className="contact_two">
                        <form action="">


                            <div><label htmlFor="name">Your Name</label>  </div>
                            <div><input type='text' name='name' placeholder='Enter Your Name' required /></div>
                            <div><label htmlFor="phone">Phone Number</label>  </div>
                            <div><input type='text' name='phone' placeholder='Enter Your Phone Number' /></div>
                            <div><label htmlFor="message">Write Your Messages here</label>  </div>
                            <div className='message'><textarea name='message' placeholder='Enter Your Message' ></textarea></div>

                            <Button type='submit' title="Submit Now" bgcolor='bgBlue' color='textwhite' />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact