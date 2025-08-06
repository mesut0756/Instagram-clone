import React from 'react'
import './Suggestion.css'
import Avatar from '@mui/material/Avatar'
import Suggestions from './Suggestions'

function Suggestion() {
  return (
    <div className='suggestion'>
      <div className='suggestion-top'>

        <Avatar className='profilepic' src='https://i.pinimg.com/736x/b0/dd/79/b0dd7968b7fcc92e4a04c542b632e2a1.jpg' />
        <div className='username'>

        <h4>mesut.ozil.260</h4>
        <p>Özil</p>
        </div>
      </div>
      <p className='p'>Suggested for you</p>
      <div className="align">

        <div className="for-you">
            <Suggestions
            profile='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa8fCXMwOK1gHUZ9T9lBggG_zwC5SJUeU7mw&s'
            name='Mane'
            suggested='suggested for you'
            />
        </div>
        <div className="for-you">
        <Suggestions 
            profile='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4lfhHVIpMX2D9ttPysZZj7VD5Gp8HFPwtVA&s'
            name='Modric.10'
            suggested='suggested for you'
        />
        </div>
        <div className="for-you">
        <Suggestions 
            profile='https://cedirates.com/_next/image/?url=https%3A%2F%2Fsportal365images.com%2Fprocess%2Fsmp-images-production%2Fpulse.com.gh%2F19022025%2Ffef8732c-ca84-4eff-83bc-55c68e17f2b0.jpg&w=1920&q=75'
            name='Vini.Jr'
            suggested='suggested for you'
        />
        </div>
        <div className="for-you">
        <Suggestions 
            profile='https://assets.bundesliga.com/contender/2025/1/imago1058371825.jpg?crop=349px%2C0px%2C2372px%2C1898px'
            name='Harry.kane'
            suggested='suggested for you'
        />
        </div>
        <div className="for-you">
        <Suggestions 
            profile='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAQMMoxkkj5fzf-ab6jek4fNZKDXFYCgr-Iw&s'
            name='Declan_Rice'
            suggested='suggested for you'
        />
        </div>
        <div className="for-you">

        </div>
        <div className="for-you">

        </div>
      </div>
    </div>
  )
}

export default Suggestion