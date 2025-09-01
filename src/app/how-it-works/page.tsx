import './how-it-works.css';
export default function HowItWorksPage() {
  return (
    <div className="w-full howItWorksBg">
      <div className="mx-auto max-w-8xl px-4 py-8 sm:py-12 lg:py-16 lg:px-12">
        <main>
          <p className="graytext mb-6">[03] — Process</p>
          <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8 text-white'>How it works</h1>

          {/* First set */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16 sm:mt-24">
            <div className="col-span-1 flex items-start">
              <div className="how-it-works-pills px-6 py-4 text-white w-fit h-fit">Planning</div>
            </div>
            <div className="col-span-1 flex items-center lg:items-start sm:items-center pt-0 lg:pt-3 sm:pt-0">
              <h1 className='text-white text-3xl'><span className='text-primary'>/</span>01</h1>
            </div>
            <div className="col-span-3 flex flex-col items-start pt-0 sm:pt-0 lg:pt-5">
              <h1 className='text-white lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>I’ll analyze requirements and outline the project roadmap</h1>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Requirement Gathering: <span className='text-gray'>Understand goals, tech stack, and user needs.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Research: <span className='text-gray'>Review similar projects and modern frontend practices.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Define Scope: <span className='text-gray'>Set features, deliverables, and timelines.</span></p>
              </div>
            </div>
            <div className="col-span-1 flex justify-start sm:justify-end pt-5">
              <p className='text-gray'>3-5 days</p>
            </div>
          </div>

          {/* Second set */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16 sm:mt-24">
            <div className="col-span-1 flex items-start">
              <div className="how-it-works-pills px-6 py-4 text-white w-fit h-fit">Architecture</div>
            </div>
            <div className="col-span-1 flex items-center lg:items-start sm:items-center pt-0 lg:pt-3 sm:pt-0">
              <h1 className='text-white text-3xl'><span className='text-primary'>/</span>02</h1>
            </div>
            <div className="col-span-3 flex flex-col items-start pt-0 sm:pt-0 lg:pt-5">
              <h1 className='text-white lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>I’ll set up the UI foundation and component structure</h1>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Wireframing: <span className='text-gray'>Create layout structures or collaborate on Figma.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Design System: <span className='text-gray'>Set up reusable components, colors, and typography.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Prototyping: <span className='text-gray'>Build interactive mockups for review.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Finalize Layouts: <span className='text-gray'>Confirm responsive designs before coding.</span></p>
              </div>
            </div>
            <div className="col-span-1 flex justify-start sm:justify-end pt-5">
              <p className='text-gray'>1 Week</p>
            </div>
          </div>

          {/* Third set */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16 sm:mt-24">
            <div className="col-span-1 flex items-start">
              <div className="how-it-works-pills px-6 py-4 text-white w-fit h-fit">Development</div>
            </div>
            <div className="col-span-1 flex items-center lg:items-start sm:items-center pt-0 lg:pt-3 sm:pt-0">
              <h1 className='text-white text-3xl'><span className='text-primary'>/</span>03</h1>
            </div>
            <div className="col-span-3 flex flex-col items-start pt-0 sm:pt-0 lg:pt-5">
              <h1 className='text-white lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>I’ll code and integrate the frontend with precision</h1>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>UI Implementation: <span className='text-gray'>Build pages using React/Next.js or chosen framework.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>API Integration: <span className='text-gray'>Connect backend services and ensure smooth data flow.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Optimization: <span className='text-gray'>Ensure responsiveness, accessibility, and performance.</span></p>
              </div>
            </div>
            <div className="col-span-1 flex justify-start sm:justify-end pt-5">
              <p className='text-gray'>5-7 days</p>
            </div>
          </div>

          {/* Fourth set */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16 sm:mt-24">
            <div className="col-span-1 flex items-start">
              <div className="how-it-works-pills px-6 py-4 text-white w-fit h-fit">Launch</div>
            </div>
            <div className="col-span-1 flex items-center lg:items-start sm:items-center pt-0 lg:pt-3 sm:pt-0">
              <h1 className='text-white text-3xl'><span className='text-primary'>/</span>04</h1>
            </div>
            <div className="col-span-3 flex flex-col items-start pt-0 sm:pt-0 lg:pt-5">
              <h1 className='text-white lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>I’ll test, deploy, and make your site production-ready</h1>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Testing: <span className='text-gray'>Cross-browser, device, and performance testing.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Bug Fixes: <span className='text-gray'>Address issues and polish interactions.</span></p>
              </div>
              <div className='mt-4 flex items-start sm:items-center gap-3'>
                <p className='text-white'>Deployment: <span className='text-gray'>Push the project live and monitor performance.</span></p>
              </div>
            </div>
            <div className="col-span-1 flex justify-start sm:justify-end pt-5">
              <p className='text-gray'>2-3 days</p>
            </div>
          </div>

          {/* Metrics Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8 lg:gap-12 mt-24">
            <div className="col-span-4">
              <div className="clientSatisfication min-h-[230px] xl:min-h-[300px] sm:min-h[200px] h-full text-white p-6 flex flex-col justify-between rounded-xl relative overflow-hidden">
                <h1 className='metrics text-7xl tracking-tighter-custom font-normal z-10'>97%</h1>
                <div className='text-end z-10'>
                  <p>Percent</p>
                  <p className='lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>Client Satisfication</p>
                </div>
                <img src="./images/howItWorksBox1.svg" className='absolute bottom-0 right-0 z-0 w-50 sm:w-50 lg:w-90 xl:w-90' alt="" />
              </div>
            </div>
            <div className="col-span-4">
              <div className="professionalExperience min-h-[250px] h-full text-white p-6 flex flex-col justify-between rounded-xl relative overflow-hidden">
                <h1 className='metrics text-7xl tracking-tighter-custom font-normal z-10'>02+</h1>
                <div className='text-end z-10'>
                  <p>Years</p>
                  <p className='lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>Coding Experience</p>
                </div>
                <img src="./images/howItWorksBox2.svg" className='absolute top-0 right-0 z-0 w-50 sm:w-50 lg:w-100 xl:w-70' alt="" />
              </div>
            </div>
            <div className="col-span-4">
              <div className="projectsCompleted bg-white min-h-[250px] h-full text-black p-6 flex flex-col justify-between rounded-xl relative overflow-hidden">
                <h1 className='metrics text-7xl tracking-tighter-custom font-normal z-10'>10+</h1>
                <div className='text-end z-10'>
                  <p>Web Apps</p>
                  <p className='lg:text-[32px] text-[18px] sm:text-[16px] font-semibold lg:font-normal sm:font-medium'>Delivered</p>
                </div>
                <img src="./images/howItWorksBox3.svg" className='absolute bottom-0 right-0 z-0 w-50 sm:w-50 lg:w-100 xl:w-70' alt="" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}