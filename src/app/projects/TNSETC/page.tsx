
import React from 'react'
import './page.css';
import { BackButton } from '@/components/ui/back-button';
const SkillShiftPage = () => {
  return (
    <div className="w-full py-4 sm:py-8 lg:py-12">
      
      <BackButton />
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12">
        <main>
          {/* Hero Image */}
          <img
            src="../images/setc-cover.png"
            alt="SkillShift Project Cover"
            className="w-full h-auto rounded-lg"
          />

          <div className='px-0 lg:px-16 xl:px-24'>
            {/* Project Info Header */}
            <div className="flex flex-col lg:flex-row mt-8 sm:mt-12 lg:mt-16 gap-6 lg:gap-0 lg:justify-between lg:items-center">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="tnstc-project-icon flex-shrink-0 w-4 h-4 sm:w-4 sm:h-4 lg:w-15 lg:h-15 p-2">
                  <img src="../images/tnstc-project.png" alt="" />
                </div>
                <h2 className='text-lg sm:text-xl lg:text-2xl font-semibold'>TNSETC - UI/UX Revamp</h2>
              </div>

              {/* Project Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6 text-center lg:text-left">
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Industry</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>Travel</p>
                </div>
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Contribution</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>UI/UX Design</p>
                </div>
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Duration</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>2 - 3 Weeks</p>
                </div>
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Platform</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>Mobile App</p>
                </div>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className='mt-8 sm:mt-12 lg:mt-16 font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-left mb-4 sm:mb-6 lg:mb-8'>
              Redesigned the TNSTC App for Seamless Travel
            </h1>

            {/* Introduction */}
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              The <span className='text-black font-semibold'>TNSETC mobile app was designed to streamline the experience of booking government buses across Tamil Nadu.</span> This project focuses on solving key usability issues and creating a user-friendly interface that empowers travelers with a frictionless journey planning process.
            </p>
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>
              With the redesigned app, users can:
            </h2>

            <ul className='list-disc pl-5 sm:pl-6 leading-10 sm:leading-14 lg:leading-14 space-y-4'>
              <li className='text-base sm:text-lg text-gray-500'>Seamless login and onboarding to reduce entry barriers</li>
              <li className='text-base sm:text-lg text-gray-500'>Smart matching based on skill preferences and availability</li>
              <li className='text-base sm:text-lg text-gray-500'>A streamlined request flow to propose or accept barters in just a few taps</li>
              <li className='text-base sm:text-lg text-gray-500'>Lightweight profiles that focus on skills, not resumes</li>
            </ul>

            {/* Challenges Section */}
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>Challenges</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              The existing TNSTC app suffers from an outdated and inconsistent user interface that makes navigation difficult, especially for first-time users and non-tech-savvy individuals. The booking process is overly complicated, with multiple unclear steps, technical jargon, and poor visual hierarchy. This leads to confusion, increased drop-off rates, and a lack of trust in digital ticketing.
            </p>
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>
              Key pain points included:
            </h2>
            <ul className='list-disc pl-5 sm:pl-6 leading-10 sm:leading-14 lg:leading-14 space-y-4'>
              <li className='text-base sm:text-lg text-gray-500'><span className='font-semibold text-black'>Cluttered screens</span> with low visual clarity</li>
              <li className='text-base sm:text-lg text-gray-500'><span className='font-semibold text-black'>No clear guidance</span> through the booking flow</li>
              <li className='text-base sm:text-lg text-gray-500'><span className='font-semibold text-black'>Redundant form fields</span> and unclear error messages</li>
              <li className='text-base sm:text-lg text-gray-500'><span className='font-semibold text-black'>Lack of feedback</span> after actions like seat selection or payment</li>
            </ul>

            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>The Solution</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              The TNSTC app was redesigned with a focus on simplicity, clarity, and accessibility. The navigation was restructured for ease, and the booking process was streamlined into just a few guided steps. A modern UI with improved readability, bilingual support (Tamil & English), and larger touch targets ensured inclusivity across user groups. Continuous feedback collection was also integrated to support ongoing UX improvements.
            </p>

            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>A Small Ask, A Big Impact</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I had a little bit   Scope of Work   from TNSTC. It was quite a normal assignment with a few diffs
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className='light-gray-box p-6'>
                <h1 className='text-[22px] font-bold'>Redraw the Interface</h1>
                <ul className='list-disc pl-5 sm:pl-6 space-y-4 mt-4'>
                  <li>App</li>
                  <li>Typography & Colors</li>
                </ul>
              </div>
              <div className='light-gray-box p-6'>
                <h1 className='text-[22px] font-bold'>Reconstructing the interface</h1>
                <ul className='list-disc pl-5 sm:pl-6 space-y-4 mt-4'>
                  <li>Userflow</li>
                  <li>Mobile App</li>
                </ul>
              </div>
              <div className='light-gray-box p-6'>
                <h1 className='text-[22px] font-bold'>User Examine</h1>
                <ul className='list-disc pl-5 sm:pl-6 space-y-4 mt-4'>
                  <li>Survey</li>
                  <li>Interviewing</li>
                  <li>Problem & Solution</li>
                  <li>User Insights</li>
                </ul>
              </div>
            </div>
            <img src="../images/tnstc-mockup-1.png" alt="" className='mt-24' />
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>Project Timeline</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              At every stage of creating the app, I will try to make it’s User Experience user friendly as possible
            </p>
            <img src="../images/tnstc-project-timeline.svg" alt="" className='mt-24' />
            <img src="../images/tnstc-mockup-2.png" alt="" className='mt-24' />
            <img src="../images/tnstc-userExamine.png" alt="" className='mt-24' />

            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>User Examine</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I got some  insights from users  who took part in making clearing on defining cons
            </p>
            <img src="../images/tnstc-user-examine.svg" alt="" className='mt-24' />
            <img src="../images/tnstc-mockup-3.svg" alt="" className='mt-24' />

            <h2 className='mt-8 sm:mt-10 lg:mt-24 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>User Interview</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I have set up  User Interview , which was part of our mission and important tip for design
            </p>
            <img src="../images/tnstc-user-persona.svg" alt="" className='mt-16' />

            <h2 className='mt-8 sm:mt-10 lg:mt-24 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>Quantitative Analysis</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I have done with  User Survey  and it helped me a lot, as I have really cool ongoing insights
            </p>
            <img src="../images/tnstc-quantitative-analysis.svg" alt="" className='mt-16' />

            <h2 className='mt-8 sm:mt-10 lg:mt-24 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>Secondary Research</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I have took up some valuable  user review  form Google Playstore, there I got lot of valuable isights too!
            </p>
            <img src="../images/tnstc-secondary-research.svg" alt="" className='mt-16' />

            <h2 className='mt-8 sm:mt-10 lg:mt-24 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>Planning</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I have Come up with these  Solutions  and are pretty proud of these
            </p>
            <img src="../images/tnstc-solutions.svg" alt="" className='mt-16' />

            <h2 className='mt-8 sm:mt-10 lg:mt-24 mb-4 text-xl sm:text-2xl lg:text-3xl font-bold'>Design Code</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-500 mb-4'>
              I Worked hard on  Design Code  for TNSTC to give brand new look of incredible & powerful
            </p>
            <img src="../images/tnstc-user-code.svg" alt="" className='mt-32' />
          </div>
        </main>
      </div>
      <div className="bg-black w-full py-4 sm:py-8 lg:py-12 mt-32">
        <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12 mb-32">
          <div className='px-0 lg:px-16 xl:px-24'>


            
            <img src="../images/tnstc-mockup-IA.svg" alt="" className='mt-32 w-full' />

          </div>
        </div>
      </div>

      <div className="bg-white w-full py-4 sm:py-8 lg:py-12 mt-12">
        <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12">
          <div className='px-0 lg:px-16 xl:px-24'>
           
            <img src="../images/tnstc-mockup-full.svg" alt="" className=' w-full' />
            
              </div>

        </div>
      </div>

      {/* Prototype Section */}
            <h1 className='font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 lg:mb-8 text-center mt-12 sm:mt-14 lg:mt-16'>
              Explore the Full Experience
            </h1>
            <p className='text-base sm:text-lg text-gray-600 text-center mb-8 sm:mb-10 lg:mb-12'>
              A realistic preview of the app's interface and user flow, captured through the final prototype screens.
            </p>

            {/* Prototype Embed */}
            <div className="skill-shift-gray-card p-6 sm:p-8 lg:p-12 rounded-lg">
              <iframe 
                style={{ border: '1px solid rgba(0, 0, 0, 0.1)' }} 
                className='w-full min-h-[80vh] lg:min-h-[100vh] sm:min-h-[80vh] rounded-lg' 
                src="https://embed.figma.com/proto/Nl2pLIq8xGUIjpHyb9rFlc/SETC-Revamp?page-id=1%3A2&node-id=12-564&p=f&viewport=96%2C264%2C0.09&scaling=scale-down&content-scaling=fixed&starting-point-node-id=3%3A167&embed-host=share" 
                allowFullScreen
              />
            </div>
                <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12">

      <div className="px-0 lg:px-16 xl:px-24">
        <h1 className='font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-2 sm:mb-4 text-left mt-12 sm:mt-14 lg:mt-16'>
  What I Learned...
</h1>
<p className='text-base sm:text-lg text-gray-600 text-left mb-6 sm:mb-8'>
  A reflection on the design decisions, challenges, and insights gained while modernizing a public transport experience.
</p>

<div className='space-y-4 sm:space-y-6'>
  <div>
    <h3 className='text-lg sm:text-xl font-bold mb-2'>Designing for the Masses :</h3>
    <p className='text-base sm:text-lg text-gray-600 leading-7 sm:leading-8'>
      Creating a UI that works across all age groups and device types meant simplifying every step — from onboarding to booking.
    </p>
  </div>

  <div>
    <h3 className='text-lg sm:text-xl font-bold mb-2'>Simplified Booking = Happier Users :</h3>
    <p className='text-base sm:text-lg text-gray-600 leading-7 sm:leading-8'>
      By reducing the number of steps and using clear CTAs, the core flow became faster, more accessible, and less error-prone.
    </p>
  </div>

  <div>
    <h3 className='text-lg sm:text-xl font-bold mb-2'>Hierarchy and Scannability :</h3>
    <p className='text-base sm:text-lg text-gray-600 leading-7 sm:leading-8'>
      We used color, typography, and spacing to build a clear visual hierarchy — crucial for quick decisions like choosing routes and timings.
    </p>
  </div>

  <div>
    <h3 className='text-lg sm:text-xl font-bold mb-2'>Designing Within Constraints :</h3>
    <p className='text-base sm:text-lg text-gray-600 leading-7 sm:leading-8'>
      Working with government systems meant balancing modern design principles with legacy technical limitations and real-world user behavior.
    </p>
  </div>

  <div>
    <h3 className='text-lg sm:text-xl font-bold mb-2'>Every Click Matters :</h3>
    <p className='text-base sm:text-lg text-gray-600 leading-7 sm:leading-8'>
      Micro interactions like loading states, seat selection feedback, and status confirmations helped boost user confidence and clarity.
    </p>
  </div>
</div>

{/* Final CTA Section */}
            <h1 className='font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 text-center mt-12 sm:mt-14 lg:mt-16'>
              Still Here? <br className="hidden sm:block" /> 
              <span className="sm:hidden"> </span>You're My Kind of User.
            </h1>
            <p className='text-base sm:text-lg text-gray-600 text-center mb-8 sm:mb-10 lg:mb-12'>
              Let's swap ideas, feedback, or even a coffee.
            </p>
            
            {/* Final Image */}
            <div className="flex justify-center">
              <img 
                src="../images/skill-shift-fun.png" 
                className='w-full max-w-2xl h-auto rounded-lg' 
                alt="Thank you illustration" 
              />
            </div>

      </div>
            </div>
    </div>
  )
}

export default SkillShiftPage