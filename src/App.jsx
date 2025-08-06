import React from 'react'
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import './App.css'
import Post from './components/Post'
import Suggestions from './components/Suggestions'
import Suggestion from './components/Suggestion'


function App() {
  return (
    <div className='app'>
    
    <div className='app-content'>
      <Sidebar />

      </div >
      <div className="app-center">

      <Feed />
      <Post />
      </div>
      <div className="app-right">
        <Suggestion />
      </div>
      {/* end */}
    </div>
  )
}

export default App
