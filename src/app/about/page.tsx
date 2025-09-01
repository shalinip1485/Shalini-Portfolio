import { Code2, Palette, Braces, Blocks, Layers, LayoutPanelTop, SquareMousePointer, Terminal, Contrast, BookCheck } from 'lucide-react';
import './about.css';
import Ribbon from '@/components/ui/Ribbon';
import CTASection from '../cta-section/page';

export default function AboutPage() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-8xl px-4 py-8 sm:py-12 lg:py-16 lg:px-12">
        <main>
           <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-8 text-black'>About Me: My <span className='text-primary'>Frontend Development Journey</span></h1>

            {/* Content Full Width */}
            <div className="w-full">
              <p className='leading-8'>My journey into frontend development started with curiosity about how design translates into functional websites. Coming from a background in computer applications, I was always fascinated by how interfaces are built, styled, and made interactive for users.</p>
              <p className='mt-4 leading-8'>I started with the basics—HTML, CSS, and JavaScript—and gradually explored modern frameworks like React and Next.js. Over time, I learned how to combine design principles with code to craft seamless, responsive, and accessible user experiences.</p>
              <p className='mt-4 leading-8'>Today, I specialize in building clean and scalable interfaces. My toolkit includes React, Next.js, Tailwind CSS, Shadcn UI components, and strong foundations in JavaScript. I enjoy turning design concepts into production-ready code that not only looks great but also performs efficiently.</p>

              <div className="light-gray-box mt-8">
                <h1 className='text-black lg:text-[20px] text-[18px] font-semibold'>Core Frontend Expertise</h1>
                <div className='mt-6 flex items-start gap-3'>
                  <p className='text-black leading-8'>Responsive Web Development with React and Next.js, ensuring fast and SEO-friendly applications.</p>
                </div>
                <div className='mt-4 flex items-start gap-3'>
                  <p className='text-black leading-8'>Styling with Tailwind CSS and Shadcn UI for modern, maintainable, and consistent design systems.</p>
                </div>
                <div className='mt-4 flex items-start gap-3'>
                  <p className='text-black leading-8'>Building reusable components, managing state, and creating dynamic, interactive user flows.</p>
                </div>
                <div className='mt-4 flex items-start gap-3'>
                  <p className='text-black leading-8'>Integrating APIs with Node.js and handling frontend-backend communication effectively.</p>
                </div>
              </div>

              <p className='mt-8 leading-8'>Driven by curiosity and creativity, I’m passionate about crafting frontend experiences that balance design and functionality. My focus is on writing clean code, building scalable systems, and delivering engaging digital products.</p>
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