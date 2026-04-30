
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons/faArrowRightLong'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Button({bgcolor,color,title}) {
  return (
    <>
    <button type='submit' className={`common_btn ${bgcolor} ${color}`}>
    {title}
    <span><FontAwesomeIcon icon={faArrowRightLong}/></span>
    </button>
    </>
  )
}

export default Button