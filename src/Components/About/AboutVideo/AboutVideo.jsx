import React, { useRef } from 'react'
import './AboutVideo.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faX } from '@fortawesome/free-solid-svg-icons'
function AboutVideo({ video, setvideo }) {
  const play = useRef(null)
  const closePlay = (e) => {
    if (e.target == play.current) {
      setvideo(false)
    }
  }
  return (
    <>
      <div className={`AboutVideo ${video ? '' : 'hide'}`} ref={play} onClick={closePlay}>
        <span className='textwhite' style={{ cursor: 'pointer', textAlign: 'center' }} onClick={() => { setvideo(false) }}><FontAwesomeIcon icon={faX} /></span>
        <video src={"edusity_assets/college-video.mp4"} controls autoPlay loop ></video>
      </div>
    </>
  )
}

export default AboutVideo