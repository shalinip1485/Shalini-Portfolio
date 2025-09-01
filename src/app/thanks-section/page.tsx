import React from 'react'
import './page.css';
import { ArrowUp } from 'lucide-react';
const Thanks = () => {
  return (
    <div className='thanks-section w-full gray-bg py-8 sm:py-12 lg:py-16 lg:px-12'>
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6">
        <div className="flex flex-row sm:flex-row justify-between items-center mb-8">
          <div className="">
            <span className='sm:flex flex items-center gap-2 text-base sm:text-base md:text-base text-white'><div className='greenDot w-3 h-3 sm:w-4 sm:h-4 rounded-full'></div>Available for Hire</span>
          </div>
          <div className='flex items-center gap-4'>
            <p className='hidden sm:flex items-center gap-2 text-base sm:text-base md:text-base text-white'>Back To Top</p>
            <div className="top-arrow-circle bg-white w-8 h-8 rounded-full flex items-center justify-center">
              <ArrowUp />
            </div>
          </div>
        </div>
        <h1 className='text-white text-2xl sm:text-4xl lg:text-6xl font-medium tracking-tighter-custom sm:tracking-tighter-custom leading-relaxed sm:leading-tight text-center max-w-5xl mx-auto my-16 sm:my-32'>Thanks for scrolling all the way down. That takes commitment.</h1>
        </div>
    </div>
  )
}

export default Thanks