import React from 'react'
import './Post.css'
import Avatar from '@mui/material/Avatar'
import Posts from './Posts'

function Post() {
  return (
    <div className='post'>
      
      <div className='item'>

        <Posts 
        profilepic='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfymfYqPpde8YLnoG-f8JQWfWkUlXBKtWFyg&s'
        title='Neymar'
        
        image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPQsK4TpI9ly8TyGSCb9wNGNsFo5XtqaxkuA&s'
        time='3h'
        
        />
      </div>
      
      <div className='item'>
        <Posts 
        profilepic='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDKQ57sPeEDPTqz7VLz0AM58Ym_1VLWW-how&s://logos-world.net/wp-content/uploads/2020/05/Instagram-Logo-2016-present.png'
        title='Ronaldo'
        image='https://editorial.uefa.com/resources/027b-16a6e8afa2a8-7441ca4b9ac5-1000/cristiano_ronaldo_of_portugal_celebrates_after_scoring_a.jpeg'
        time='5h'
        />

      </div>
      
      <div className='item'>
        <Posts 
        profilepic='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3MbiS14T_NHfYEsao59b11vW_i0-hqPp4Aw&s'
        image='https://athlonsports.com/.image/w_3840,q_auto:good,c_fill,ar_4:3/MjY6MDAwMDAwMDAwNjIwMjQw/inter-miami-cf-v-necaxa-leagues-cup-phase-one-620240.jpg'
        time='21h'
        title='Messi'
        />
        <div className="item">

        <Posts 
        profilepic='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdwuvUPSPMo-bUQJPhWOB9nDTNpSkukJS9KQ&s'
        time='1d'
        title='m_10'
        image='https://pictures.tribuna.com/image/d2f6286f-89dd-4794-9d05-e36bd3248a74'    
        />
        </div>
        <div className="item">
          <Posts 
          profilepic='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWKvDBBCWrGBxzZiNciN1aCVlo6PTJLo6eg&s'
          time='3d'
          title='Ramos'
          image='https://ichef.bbci.co.uk/ace/standard/948/cpsprodpb/732e/live/de88b4f0-f809-11ef-86bb-a924c748a1a8.jpg'
          />
        </div>

      </div>
        
    </div>
  )
}

export default Post