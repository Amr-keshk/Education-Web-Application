import React from 'react'
import poster from "/poster.png"
function Hero() {
  return (
    <div className='bg-[var(--dark-blue)]'>
      <img className='w-1/2' src={poster} alt="" />
    </div>
  )
}

export default Hero