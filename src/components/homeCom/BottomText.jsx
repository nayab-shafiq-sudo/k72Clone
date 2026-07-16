import React from 'react'
import { Link } from 'react-router-dom'

const rafce = () => {
  return (
      <div className='flex items-center justify-center gap-5 py-3'>
        <Link className='text-white text-2xl md:text-4xl lg:text-5xl border-[3px] rounded-full sm:px-4 sm:py-1 md:px-6 md:py-1.5 lg:px-8 lg:py-2 hover:text-amber-300' to='/projects'>PROJECTS</Link>
        <Link className='text-white text-2xl md:text-4xl lg:text-5xl border-[3px] rounded-full sm:px-4 sm:py-1 md:px-6 md:py-1.5 lg:px-8 lg:py-2 hover:text-amber-300' to='/agency'>AGENCY</Link>
      </div>
  )
}

export default rafce
