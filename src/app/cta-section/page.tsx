import React from 'react'
import { CalButton } from '@/components/ui/cal-embed';
import './page.css';

const CTASection = () => {
  return (
    <div className='cta-section w-full gray-bg py-8 sm:py-12 lg:py-16 lg:px-12'>
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6">
        <div className="flex flex-wrap text-center sm:text-left">
          <div className="w-full lg:w-6/12 mb-6 sm:mb-0">       
            <h2 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center sm:text-left mb-4 sm:mb-8 text-white'>Let's create something <br /> extraordinary together<span className='text-primary'>.</span></h2>
            <p className='text-gray text-base sm:text-lg lg:text-xl mt-4 sm:mt-6'>Let's make an impact</p>
          </div>
          <div className="w-full lg:w-6/12 flex flex-col items-center sm:items-start">
            <div className='flex flex-col sm:flex-row items-center gap-6 mb-10'>
              <img src="./images/shalini-img.svg" alt="" className="max-w-[80px] h-auto" />
              <div>
                <h1 className='text-white lg:text-[24px] text-[20px] sm:text-[20px] font-semibold lg:font-normal sm:font-medium'>Shalini P</h1>
                <p className='text-gray text-sm sm:text-base lg:text-lg'>Front-End Developer</p>
              </div>
            </div>
            <p className='text-gray text-sm sm:text-base lg:text-base'>Contact Me</p>
            <h1 className='text-white lg:text-[24px] text-[24px] sm:text-[24px] font-normal mb-10'>
              <a 
                href="mailto:shalinip1485@gmail.com" 
                className="hover:text-primary transition-colors duration-200"
              >
                shalinip1485<span className='text-primary'>@</span>gmail.com
              </a>
            </h1>
            <p className='text-gray text-sm sm:text-base lg:text-lg'>Hit me up if you’re looking for a<span className='text-white'> fast, reliable Frontend Developer</span> who can turn your ideas into seamless digital experiences.</p>
            <div className="more-about-me mt-8 sm:mt-8 w-full flex justify-center sm:justify-start">
              <CalButton className='book-a-call'>
                <span className='text-sm sm:text-base'>Book A Free Call</span>
                <span className='arrowCircle'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M7 7H17V17" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7 17L17 7" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </CalButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CTASection