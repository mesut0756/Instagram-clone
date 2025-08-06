import React from 'react'
import './Posts.css'
import Avatar from '@mui/material/Avatar'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentIcon from '@mui/icons-material/Comment';
import TelegramIcon from '@mui/icons-material/Telegram';

function Posts({profilepic, title, image, time}) {
  return (
    <div>
      <div className='posts-top'>
        <div className='profile'>
        
      <Avatar className='vatar' src={profilepic}/>
        </div>

      <h3>{title}</h3>
      <img src="https://media.istockphoto.com/id/1396933001/vector/vector-blue-verified-badge.jpg?s=612x612&w=0&k=20&c=aBJ2JAzbOfQpv2OCSr0k8kYe0XHutOGBAJuVjvWvPrQ=" alt="" className='bluetick' />
      <h3 className='dot'>.</h3>
      <h3 className='time'>{time}</h3>
      <MoreHorizIcon className='more'/>
      </div>
    <div style={{backgroundImage:`url(${image})`}} className='posts-centre'>

      
    </div>

    <div className="posts-bottom">
    <div className="like">
      <FavoriteBorderIcon />
      
    </div>
    <div className="comment">

      <CommentIcon />
    </div>
    <div className="share">
      <TelegramIcon />

    </div>
    </div>

    </div>
  )
}

export default Posts