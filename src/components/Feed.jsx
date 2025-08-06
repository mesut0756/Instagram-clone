import React from 'react'
import './Feed.css'
import Story from './Story'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import Post from './Post';


function Feed() {
  return (
    <div className='feed'>
      {/* Story */}
      <div className='feed-top'>
      <div className='avatar'>
        
      <Story 
        img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDKQ57sPeEDPTqz7VLz0AM58Ym_1VLWW-how&s://logos-world.net/wp-content/uploads/2020/05/Instagram-Logo-2016-present.png'
        title='Ronaldo'
        />
      </div>
      <div className='avatar'>
      <Story 
      img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3MbiS14T_NHfYEsao59b11vW_i0-hqPp4Aw&s'
      title='Messi'
      />
        
      </div>
      <div className='avatar'>
      <Story 
      img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfymfYqPpde8YLnoG-f8JQWfWkUlXBKtWFyg&s'
      title='Neymar'
      />

      </div>
      <div className='avatar'>
      <Story 
      img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWKvDBBCWrGBxzZiNciN1aCVlo6PTJLo6eg&s'
      title='Ramos'
      />

      </div>
    <div className='avatar'>

    <Story 
    img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdwuvUPSPMo-bUQJPhWOB9nDTNpSkukJS9KQ&s'
    title='m_10'
    />
    </div>

      </div>
      {/* posts */}
      <div className='feed-bottom'>

    
      </div>

    </div>
  )
}

export default Feed
