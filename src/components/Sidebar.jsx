import React from 'react'
import './Sidebar.css'
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import SearchIcon from '@mui/icons-material/Search';
import ExploreIcon from '@mui/icons-material/Explore';
import AddBoxIcon from '@mui/icons-material/AddBox';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import Avatar from '@mui/material/Avatar';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import ChatIcon from '@mui/icons-material/Chat';

function Sidebar() {
  return (
    <div className='sidebar'>
      {/* header */}
      
        
      <img src="https://logos-world.net/wp-content/uploads/2020/05/Instagram-Logo-2016-present.png" alt="" />
      {/* sidebar */}
      
      <div className="sidebar-icons">
        <div className="icons">          
        <HomeFilledIcon />
        
        <h4>Home</h4>
        </div>
        <div className="icons">          
        <SearchIcon />
        <h4>Search</h4>
        </div>
        <div className="icons">          
        <ExploreIcon />
        <h4>Explore</h4>
        </div>
        <div className="icons">          
        <VideoLibraryIcon />
        <h4>Reels</h4>
        </div>
        <div className="icons">      

        <ChatIcon />
        <h4>Messages</h4>
        </div>
        <div className="icons">          
        <FavoriteBorderIcon />
        <h4>Notifications</h4>
        </div>
        <div className="icons">          
        <AddBoxIcon />
        <h4>Create</h4>
        </div>
        <div className="icons">          
        <InsertChartIcon />
        <h4>Dashboard</h4>
        </div>
        <div className="icons">          
        <Avatar src='https://i.pinimg.com/736x/b0/dd/79/b0dd7968b7fcc92e4a04c542b632e2a1.jpg'/>
        <h4>Profile</h4>
        </div>
        
      </div>
    </div>
  )
}

export default Sidebar
