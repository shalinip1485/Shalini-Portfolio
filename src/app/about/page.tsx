import { Code2, Palette, Braces, Blocks, Layers, LayoutPanelTop, SquareMousePointer, Terminal, Contrast, BookCheck, FileBox } from 'lucide-react';
import './about.css';
import Ribbon from '@/components/ui/Ribbon';
import CTASection from '../cta-section/page';

export default function AboutPage() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-8xl px-4 py-8 sm:py-12 lg:py-16 lg:px-12">
        <main>
           <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-8 text-black'>About Me: My <span className='text-primary'>Frontend Development Journey</span></h1>

           {/* Mobile/Tablet: Image first, Desktop: Grid layout */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-24">
            {/* Image - shows first on mobile/tablet, right column on desktop */}
            <div className="lg:col-span-5 lg:order-2 mb-8 lg:mb-0">
              <img src="/images/Award.png" className='rounded-lg aspect-square object-cover object-top lg:aspect-auto lg:object-contain h-auto w-full' alt="" />
            </div>
            
            {/* Content - shows second on mobile/tablet, left column on desktop */}
            <div className="lg:col-span-7 lg:order-1">
              <p className='leading-8'>My journey from SRM to a career in UI/UX began in an unexpected way. While pursuing my MCA, I dreamed of opening a photography studio, but family responsibilities changed my direction. One afternoon in a tea shop, a video about UI/UX design popped up on my mobile and it instantly caught my imagination. Back in my hostel room, I dove deep—exploring Figma tutorials and hundreds of free online resources, teaching myself the essentials of design.</p>
              <p className='mt-4 leading-8'>During campus placements at SRM, when everyone opted for typical development roles, I was the only one to choose UI/UX Design. This caught the attention of the Functional Head at FSS. Curious, he asked about my interest. I shared my story from the tea shop, which resonated so much that he took me straight to the UI/UX team for an immediate interview. That moment marked the real beginning of my design career.</p>
              <p className='mt-4 leading-8'>My work bridges UI/UX and frontend development: I collaborate with developers, leveraging skills in HTML, CSS, JavaScript, and jQuery to ensure our products are not just appealing, but also highly usable.</p>
              <div className="light-gray-box mt-8">
                <h1 className='text-black lg:text-[20px] text-[18px] sm:text-[16px] font-semibold lg:font-semibold sm:font-medium'>Today at FSS, I work closely on:</h1>
                <div className='mt-6 flex items-start gap-3'>
                  <span className='mt-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 50 50" fill="none" className='self-start'>
                   <path d="M42.6348 35.5801C42.4765 35.8442 42.2677 36.0746 42.0203 36.258C41.7729 36.4414 41.4919 36.5743 41.1931 36.649C40.8944 36.7238 40.5838 36.7389 40.2793 36.6935C39.9747 36.6482 39.682 36.5433 39.418 36.3848L27.3438 29.1387V42.1875C27.3438 42.8091 27.0968 43.4052 26.6573 43.8448C26.2177 44.2843 25.6216 44.5312 25 44.5312C24.3784 44.5312 23.7823 44.2843 23.3427 43.8448C22.9032 43.4052 22.6563 42.8091 22.6563 42.1875V29.1387L10.582 36.3848C10.3181 36.5431 10.0256 36.648 9.72113 36.6933C9.41668 36.7386 9.10629 36.7236 8.80767 36.6489C8.50906 36.5743 8.22806 36.4416 7.98074 36.2584C7.73341 36.0751 7.5246 35.845 7.36622 35.5811C7.04635 35.048 6.95133 34.4098 7.10205 33.8067C7.25278 33.2036 7.6369 32.6851 8.16993 32.3652L20.4453 25L8.16993 17.6348C7.6369 17.3149 7.25278 16.7964 7.10205 16.1933C6.95133 15.5902 7.04635 14.952 7.36622 14.4189C7.68608 13.8859 8.20459 13.5018 8.80767 13.3511C9.41076 13.2003 10.049 13.2954 10.582 13.6152L22.6563 20.8613V7.8125C22.6563 7.1909 22.9032 6.59476 23.3427 6.15522C23.7823 5.71568 24.3784 5.46875 25 5.46875C25.6216 5.46875 26.2177 5.71568 26.6573 6.15522C27.0968 6.59476 27.3438 7.1909 27.3438 7.8125V20.8613L39.418 13.6152C39.6819 13.4569 39.9744 13.352 40.2789 13.3067C40.5833 13.2614 40.8937 13.2764 41.1923 13.3511C41.491 13.4257 41.7719 13.5584 42.0193 13.7416C42.2666 13.9249 42.4754 14.155 42.6338 14.4189C42.7922 14.6829 42.897 14.9754 42.9423 15.2799C42.9877 15.5843 42.9726 15.8947 42.898 16.1933C42.8233 16.4919 42.6906 16.7729 42.5074 17.0202C42.3242 17.2676 42.094 17.4764 41.8301 17.6348L29.5547 25L41.8301 32.3652C42.363 32.6849 42.7472 33.2032 42.8981 33.806C43.049 34.4089 42.9543 35.047 42.6348 35.5801Z" fill="#FD3F00"/>
                  </svg>
                  </span>
                  <p className='text-black leading-8'>Mobile application design for major Indian banks like BOI and IOB, creating intuitive and secure user experiences for their banking apps.</p>
                </div>
                <div className='mt-4 flex items-start gap-3'>
                  <span className='mt-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 50 50" fill="none" className='self-start'>
                   <path d="M42.6348 35.5801C42.4765 35.8442 42.2677 36.0746 42.0203 36.258C41.7729 36.4414 41.4919 36.5743 41.1931 36.649C40.8944 36.7238 40.5838 36.7389 40.2793 36.6935C39.9747 36.6482 39.682 36.5433 39.418 36.3848L27.3438 29.1387V42.1875C27.3438 42.8091 27.0968 43.4052 26.6573 43.8448C26.2177 44.2843 25.6216 44.5312 25 44.5312C24.3784 44.5312 23.7823 44.2843 23.3427 43.8448C22.9032 43.4052 22.6563 42.8091 22.6563 42.1875V29.1387L10.582 36.3848C10.3181 36.5431 10.0256 36.648 9.72113 36.6933C9.41668 36.7386 9.10629 36.7236 8.80767 36.6489C8.50906 36.5743 8.22806 36.4416 7.98074 36.2584C7.73341 36.0751 7.5246 35.845 7.36622 35.5811C7.04635 35.048 6.95133 34.4098 7.10205 33.8067C7.25278 33.2036 7.6369 32.6851 8.16993 32.3652L20.4453 25L8.16993 17.6348C7.6369 17.3149 7.25278 16.7964 7.10205 16.1933C6.95133 15.5902 7.04635 14.952 7.36622 14.4189C7.68608 13.8859 8.20459 13.5018 8.80767 13.3511C9.41076 13.2003 10.049 13.2954 10.582 13.6152L22.6563 20.8613V7.8125C22.6563 7.1909 22.9032 6.59476 23.3427 6.15522C23.7823 5.71568 24.3784 5.46875 25 5.46875C25.6216 5.46875 26.2177 5.71568 26.6573 6.15522C27.0968 6.59476 27.3438 7.1909 27.3438 7.8125V20.8613L39.418 13.6152C39.6819 13.4569 39.9744 13.352 40.2789 13.3067C40.5833 13.2614 40.8937 13.2764 41.1923 13.3511C41.491 13.4257 41.7719 13.5584 42.0193 13.7416C42.2666 13.9249 42.4754 14.155 42.6338 14.4189C42.7922 14.6829 42.897 14.9754 42.9423 15.2799C42.9877 15.5843 42.9726 15.8947 42.898 16.1933C42.8233 16.4919 42.6906 16.7729 42.5074 17.0202C42.3242 17.2676 42.094 17.4764 41.8301 17.6348L29.5547 25L41.8301 32.3652C42.363 32.6849 42.7472 33.2032 42.8981 33.806C43.049 34.4089 42.9543 35.047 42.6348 35.5801Z" fill="#FD3F00"/>
                  </svg>
                  </span>
                  <p className='text-black leading-8'>Designing the UPI Whitelabel SDK product—a powerful mobile application solution enabling seamless digital transactions.</p>
                </div>
                <div className='mt-4 flex items-start gap-3'>
                  <span className='mt-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 50 50" fill="none" className='self-start'>
                   <path d="M42.6348 35.5801C42.4765 35.8442 42.2677 36.0746 42.0203 36.258C41.7729 36.4414 41.4919 36.5743 41.1931 36.649C40.8944 36.7238 40.5838 36.7389 40.2793 36.6935C39.9747 36.6482 39.682 36.5433 39.418 36.3848L27.3438 29.1387V42.1875C27.3438 42.8091 27.0968 43.4052 26.6573 43.8448C26.2177 44.2843 25.6216 44.5312 25 44.5312C24.3784 44.5312 23.7823 44.2843 23.3427 43.8448C22.9032 43.4052 22.6563 42.8091 22.6563 42.1875V29.1387L10.582 36.3848C10.3181 36.5431 10.0256 36.648 9.72113 36.6933C9.41668 36.7386 9.10629 36.7236 8.80767 36.6489C8.50906 36.5743 8.22806 36.4416 7.98074 36.2584C7.73341 36.0751 7.5246 35.845 7.36622 35.5811C7.04635 35.048 6.95133 34.4098 7.10205 33.8067C7.25278 33.2036 7.6369 32.6851 8.16993 32.3652L20.4453 25L8.16993 17.6348C7.6369 17.3149 7.25278 16.7964 7.10205 16.1933C6.95133 15.5902 7.04635 14.952 7.36622 14.4189C7.68608 13.8859 8.20459 13.5018 8.80767 13.3511C9.41076 13.2003 10.049 13.2954 10.582 13.6152L22.6563 20.8613V7.8125C22.6563 7.1909 22.9032 6.59476 23.3427 6.15522C23.7823 5.71568 24.3784 5.46875 25 5.46875C25.6216 5.46875 26.2177 5.71568 26.6573 6.15522C27.0968 6.59476 27.3438 7.1909 27.3438 7.8125V20.8613L39.418 13.6152C39.6819 13.4569 39.9744 13.352 40.2789 13.3067C40.5833 13.2614 40.8937 13.2764 41.1923 13.3511C41.491 13.4257 41.7719 13.5584 42.0193 13.7416C42.2666 13.9249 42.4754 14.155 42.6338 14.4189C42.7922 14.6829 42.897 14.9754 42.9423 15.2799C42.9877 15.5843 42.9726 15.8947 42.898 16.1933C42.8233 16.4919 42.6906 16.7729 42.5074 17.0202C42.3242 17.2676 42.094 17.4764 41.8301 17.6348L29.5547 25L41.8301 32.3652C42.363 32.6849 42.7472 33.2032 42.8981 33.806C43.049 34.4089 42.9543 35.047 42.6348 35.5801Z" fill="#FD3F00"/>
                  </svg>
                  </span>
                  <p className='text-black leading-8'>Payment gateway interfaces for Middle Eastern banks.</p>
                </div>
                <div className='mt-4 flex items-start gap-3'>
                  <span className='mt-1'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 50 50" fill="none" className='self-start'>
                   <path d="M42.6348 35.5801C42.4765 35.8442 42.2677 36.0746 42.0203 36.258C41.7729 36.4414 41.4919 36.5743 41.1931 36.649C40.8944 36.7238 40.5838 36.7389 40.2793 36.6935C39.9747 36.6482 39.682 36.5433 39.418 36.3848L27.3438 29.1387V42.1875C27.3438 42.8091 27.0968 43.4052 26.6573 43.8448C26.2177 44.2843 25.6216 44.5312 25 44.5312C24.3784 44.5312 23.7823 44.2843 23.3427 43.8448C22.9032 43.4052 22.6563 42.8091 22.6563 42.1875V29.1387L10.582 36.3848C10.3181 36.5431 10.0256 36.648 9.72113 36.6933C9.41668 36.7386 9.10629 36.7236 8.80767 36.6489C8.50906 36.5743 8.22806 36.4416 7.98074 36.2584C7.73341 36.0751 7.5246 35.845 7.36622 35.5811C7.04635 35.048 6.95133 34.4098 7.10205 33.8067C7.25278 33.2036 7.6369 32.6851 8.16993 32.3652L20.4453 25L8.16993 17.6348C7.6369 17.3149 7.25278 16.7964 7.10205 16.1933C6.95133 15.5902 7.04635 14.952 7.36622 14.4189C7.68608 13.8859 8.20459 13.5018 8.80767 13.3511C9.41076 13.2003 10.049 13.2954 10.582 13.6152L22.6563 20.8613V7.8125C22.6563 7.1909 22.9032 6.59476 23.3427 6.15522C23.7823 5.71568 24.3784 5.46875 25 5.46875C25.6216 5.46875 26.2177 5.71568 26.6573 6.15522C27.0968 6.59476 27.3438 7.1909 27.3438 7.8125V20.8613L39.418 13.6152C39.6819 13.4569 39.9744 13.352 40.2789 13.3067C40.5833 13.2614 40.8937 13.2764 41.1923 13.3511C41.491 13.4257 41.7719 13.5584 42.0193 13.7416C42.2666 13.9249 42.4754 14.155 42.6338 14.4189C42.7922 14.6829 42.897 14.9754 42.9423 15.2799C42.9877 15.5843 42.9726 15.8947 42.898 16.1933C42.8233 16.4919 42.6906 16.7729 42.5074 17.0202C42.3242 17.2676 42.094 17.4764 41.8301 17.6348L29.5547 25L41.8301 32.3652C42.363 32.6849 42.7472 33.2032 42.8981 33.806C43.049 34.4089 42.9543 35.047 42.6348 35.5801Z" fill="#FD3F00"/>
                  </svg>
                  </span>
                  <p className='text-black leading-8'>Internal tools: server monitoring dashboards, administrative and banking interfaces.</p>
                </div>
              </div>
              <p className='mt-8 leading-8'>Driven by curiosity and empathy, I'm passionate about designing digital products that simplify complexity and create value for both users and businesses.</p>
            </div>
          </div>

            <h1 className='text-black lg:text-[32px] text-[20px] font-semibold mt-16'>Few Of My Top Skills</h1>
            <div className="flex mt-8 gap-4 flex-wrap">
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Code2 /> HTML
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Palette /> CSS
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Braces /> JavaScript
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Blocks /> jQuery
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Layers /> Bootstrap
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <LayoutPanelTop /> Tailwind CSS
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <SquareMousePointer /> React
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Terminal /> Next.js
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Palette /> UI Design & Development
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Contrast /> Responsive Design
              </div>
              <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <BookCheck /> API Integration
              </div>
               <div className="skill-box flex items-center justify-center gap-2 w-full sm:w-auto">
                    <FileBox /> AJAX
              </div>
            </div>

            <h1 className='text-black lg:text-[32px] text-[20px] font-semibold mt-16'>Work Experience</h1>
             <div className="light-gray-box-experience mt-4 p-4 lg:p-6">
               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                 <div className='flex flex-col lg:flex-row lg:items-center gap-4'>
                   <img src="./images/fss-logo.svg" alt="" className="w-16 lg:w-auto lg:h-auto" />
                   <div className="flex flex-col gap-2">
                     <p className='font-semibold text-black text-[16px] lg:text-[20px]'>Financial Software and Systems</p>
                     <p className='text-[14px] lg:text-[18px] text-gray-600'>Frontend Developer</p>
                   </div>
                 </div>
                 <p className='text-gray-400 text-[14px] lg:text-[16px]'>AUG 2023 - Current</p>
               </div>
             </div>

             <h1 className='text-black lg:text-[32px] text-[20px] font-semibold mt-16'>Internship Experience</h1>
             <div className="light-gray-box-experience mt-4 p-4 lg:p-6">
               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                 <div className='flex flex-col lg:flex-row lg:items-center gap-4'>
                   <img src="./images/fss-logo.svg" alt="" className="w-16 lg:w-auto lg:h-auto" />
                   <div className="flex flex-col gap-2">
                     <p className='font-semibold text-black text-[16px] lg:text-[20px]'>Financial Software and Systems</p>
                     <p className='text-[14px] lg:text-[18px] text-gray-600'>Frontend Developer Intern</p>
                   </div>
                 </div>
                 <p className='text-gray-400 text-[14px] lg:text-[16px]'>FEB 2023 - JUL 2023</p>
               </div>
             </div>

             <h1 className='text-black lg:text-[32px] text-[20px] font-semibold mt-16'>Education History</h1>
             <div className="light-gray-box-experience mt-4 p-4 lg:p-6">
               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                 <div className='flex flex-col lg:flex-row lg:items-center gap-4'>
                   <img src="./images/srm-logo.svg" alt="" className="w-16 lg:w-auto lg:h-auto" />
                   <div className="flex flex-col gap-2">
                     <p className='font-semibold text-black text-[16px] lg:text-[20px]'>SRM Institute of Science and Technology</p>
                     <p className='text-[14px] lg:text-[18px] text-gray-600'>Masters in Computer Applications</p>
                   </div>
                 </div>
                 <p className='text-gray-400 text-[14px] lg:text-[16px]'>AUG 2021 - FEB 2023</p>
               </div>
             </div>

             <div className="light-gray-box-experience mt-4 p-4 lg:p-6">
               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                 <div className='flex flex-col lg:flex-row lg:items-center gap-4'>
                   <img src="./images/vellalar.svg" alt="" className="w-16 lg:w-auto lg:h-auto" />
                   <div className="flex flex-col gap-2">
                     <p className='font-semibold text-black text-[16px] lg:text-[20px]'>Vellalar College For Women</p>
                     <p className='text-[14px] lg:text-[18px] text-gray-600'>Bachelors in Physics</p>
                   </div>
                 </div>
                 <p className='text-gray-400 text-[14px] lg:text-[16px]'>AUG 2018 - MAY 2021</p>
               </div>
             </div>
        </main>
      </div>
          <Ribbon/>
          <CTASection/>
    </div>
  );
}