import React from 'react'
import Heading from '../Heading/Heading'
import './Gallery.css'
import Button from '../../Button'

function Gallery() {
  const gallery_collection = [
    {
      img: 'edusity_assets/gallery-1.png'
    },
    {
      img: 'edusity_assets/gallery-2.png'
    },
    {
      img: 'edusity_assets/gallery-3.png'
    },
    {
      img: 'edusity_assets/gallery-4.png'
    }
  ]
  return (
    <>
      <div className="Gallery">
        <Heading heading='Campus Photos' subheading='Gallery' />
        <div className="container">
          {
            gallery_collection.map((item, index) => {
              return (

                <div className="Gallery_img" key={index}>
                  <img src={item.img} alt="gallery-img" className='gallery-img'  key={index}/>
                </div>

              )
            })
          }
        </div>
        <div className="gallery_more" style={{textAlign:'center',marginTop:'30px'}}>
          <Button title='See more here' type='button' bgcolor='bgBlue' color='textwhite'/>
        </div>
      </div>
    </>
  )
}

export default Gallery