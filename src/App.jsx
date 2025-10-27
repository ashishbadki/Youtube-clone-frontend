import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VideoCard from './components/VideoCard.jsx'
import VideoGrid from './components/VideoGrid.jsx'
import { AppBar } from './components/AppBar.jsx'
import { LeftBar } from './components/LeftBar.jsx'
function App() {
  const [count, setCount] = useState(0)

  return(
    <div>
      {/* <VideoCard 
        title={"Learn React in 30 Minutes || React Tutorial for Beginners"}
        channelName={"Code Academy"}
        views={"1.2M views"}
        uploadTime={"2 weeks ago"}
        image={"thumbnail.avif"} 
        channelImage={"channelLogo.jpeg"}   
      >
      </VideoCard> */}
      <LeftBar></LeftBar>
      <AppBar></AppBar>
      <VideoGrid></VideoGrid>
    </div>
  )
}

export default App
