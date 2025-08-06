import React from 'react'
import './Suggestions.css'
import Avatar from '@mui/material/Avatar'

function Suggestions({profile, name, suggested}) {
  return (
    <div className='suggestions'>
      <Avatar className='profile' src={profile}/>
      <div className='suggested'>

      <h3>{name}</h3>
      <p>{suggested}</p>
      </div>
    </div>
  )
}

export default Suggestions