import React from 'react'
import './Story.css'

function Story({img, title}) {
  return (
    <div className='story'>

    <div className='story-img'>
      

    <img className='img' src={img} alt="" />
      
    </div>
      <h3>{title}</h3>
    </div>
  )
}

export default Story
