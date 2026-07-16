import React from 'react'
import Video from './Video'

const TopText = () => {
  return (
    <div>
      <div className='font-oswald font-normal text-white uppercase text-center mt-105 md:mt-90 lg:mt-0'>
        <div className='text-6xl md:text-8xl tracking-wider'>L'étincelle</div>
        <div className='text-6xl md:text-8xl tracking-wider flex items-center justify-center'>qui<div className='lg:mt-3 w-25 h-10 md:w-35 md:h-17 lg:w-45 lg:h-20 rounded-full overflow-hidden'><Video /></div>génère</div>
        <div className='text-6xl md:text-8xl tracking-wider'>la créativité</div>
      </div>
    </div>
  )
}

export default TopText
