import React from 'react'
import Video from '../components/homeCom/Video'
import TopText from '../components/homeCom/TopText'
import BottomText from '../components/homeCom/BottomText'
import CenterText from '../components/homeCom/CenterText'

const HomePg = () => {
  return (
    <div>

      <div className='w-screen h-screen fixed'>
      <Video />
      </div>

      <div className='w-full h-screen relative flex flex-col justify-between'>
        <TopText />
        <CenterText />
        <BottomText />
      </div>
    </div>
  )
}

export default HomePg
