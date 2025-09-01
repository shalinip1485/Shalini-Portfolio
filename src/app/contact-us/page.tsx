"use client";

import { useState } from 'react';
import { toast } from 'sonner';
import Ribbon from '@/components/ui/Ribbon';
import { CalEmbed, CalButton } from '@/components/ui/cal-embed';
import './contact-us.css';
import CTASection from '../cta-section/page';
import FAQPage from '../faq/page';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Using Formspree for reliable email delivery
      const response = await fetch('https://formspree.io/f/mandbbea', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        toast.success('Message sent successfully! I\'ll get back to you soon.', {
          description: 'Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', message: '' });
        console.log('Email sent successfully!');
      } else {
        toast.error('Failed to send message', {
          description: 'Please try again or email me directly.',
        });
        console.error('Form submission error:', response.status);
      }
    } catch (error: any) {
      console.error('Submission Error:', error);
      toast.error('Network error', {
        description: 'Please check your connection and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Cal.com Embed - Initialize the Cal.com script */}
      <CalEmbed />
      
      <div className="mx-auto max-w-8xl px-4 py-8 sm:py-12 lg:py-16 lg:px-12">
        <main>
          <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8 text-black'>Let's create something <br /><span className='text-primary'>amazing together!</span></h1>
          <div className="flex flex-col lg:flex-row gap-12 mt-6 lg:mt-16">
            <div className="w-full lg:w-6/12 flex flex-col items-center sm:items-start hidden sm:flex">
              <div className='flex flex-col sm:flex-row items-center gap-6 mb-10'>
                <img src="./images/shalini-img.svg" alt="" className="max-w-[80px] h-auto" />
                <div>
                  <h1 className='text-black lg:text-[24px] text-[20px] sm:text-[20px] font-semibold lg:font-normal sm:font-medium'>Shalini P</h1>
                  <p className='text-gray text-sm sm:text-base lg:text-lg'>Front-End Developer</p>
                </div>
              </div>
              <p className='text-gray text-sm sm:text-base lg:text-base'>Contact Me</p>
              <h1 className='text-black lg:text-[24px] text-[24px] sm:text-[24px] font-normal mb-10'>
              <a 
                href="mailto:shalinip1485@gmail.com" 
                className="hover:text-primary transition-colors duration-200"
              >
                shalinip1485<span className='text-primary'>@</span>gmail.com
              </a>
              </h1>
              <p className='text-gray-400 text-sm sm:text-base lg:text-lg'>
            Hit me up if you're looking for a <span className='text-black'>skilled, reliable Frontend Developer</span> who can build fast, responsive, and modern web applications
          </p>
              <div className="more-about-me mt-4 sm:mt-8 w-full flex justify-center sm:justify-start">
                  <CalButton className='moreAboutMeBtn'>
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
            
            {/* Right side: Form */}
            <div className="w-full lg:w-6/12 light-gray-bg p-6 rounded-lg">
              <h2 className='text-black text-[18px] font-semibold mb-4'>Let's get in touch</h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="flex flex-col">
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-1 p-2 border border-gray-300 rounded-md custom-input" 
                    placeholder="Your Name" 
                    required 
                    disabled={isLoading}
                  />
                </label>
                <label className="flex flex-col">
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-1 p-2 border border-gray-300 rounded-md custom-input" 
                    placeholder="Your Email" 
                    required 
                    disabled={isLoading}
                  />
                </label>
                <label className="flex flex-col">
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="mt-1 p-2 border border-gray-300 rounded-md custom-input" 
                    placeholder="Your Message" 
                    rows={4} 
                    required
                    disabled={isLoading}
                  ></textarea>
                </label>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className={`cursor-pointer mt-0 text-white py-2 px-4 rounded-md hover:bg-primary-dark send-message-button ${
                    isLoading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
      <FAQPage />
      <Ribbon />
      <CTASection />
    </div>
  );
}