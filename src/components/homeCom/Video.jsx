import React from 'react'
import landingVideo from '../../images/l72yt-video.mp4'

const Video = () => {
  return (
    <div className='w-full h-full'>
      <video className='w-full h-full object-cover' muted loop autoPlay src={landingVideo}></video>
    </div>
  )
}

export default Video
