import React from 'react'

const Row = ({employeeData, isLast}) => {
    // console.log(employeeData)
  return (
        // <div className='absolute top-[50%]  w-[24%] h-[75%] bg-red-400'></div>
        <div className={`group relative w-full h-20 border-t border-black flex items-center justify-between px-3 ${isLast ? "border-b" : ''}`}>
            <div className="absolute left-0 top-0 w-full h-0 group-hover:h-20 transition-all duration-300 bg-[#d3fd50]"></div>
            <h2 className='relative sm:text-sm md:text-xl lg:text-2xl font-semibold '>{employeeData.designation}</h2> 
            <h2 className='relative text-xl md:text-3xl lg:text-4xl font-bold'>{employeeData.name}</h2>
        </div>

  )
}

export default Row
