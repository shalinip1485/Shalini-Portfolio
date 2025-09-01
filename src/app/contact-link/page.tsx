"use client";

import { ArrowUpRight, Dribbble, Instagram, Linkedin, Youtube } from 'lucide-react';
import './contact-link.css';

interface SocialCard {
  id: string;
  title: string;
  url: string;
  icon: React.ReactNode;
  bgColor: string;
  iconBgColor: string;
  textColor: string;
}

export default function ContactLinkPage() {
  const socialCards: SocialCard[] = [
    // {
    //   id: 'instagram',
    //   title: 'Instagram',
    //   url: 'https://www.instagram.com/gunal.uiux/',
    //   icon: <Instagram size={32}/>,
    //   bgColor: 'bg-white',
    //   iconBgColor: 'bg-primary',
    //   textColor: 'text-black'
    // },
    // {
    //   id: 'dribbble',
    //   title: 'Dribbble',
    //   url: 'https://dribbble.com/gunaldesigns01',
    //   icon: <Dribbble size={32}/>,
    //   bgColor: 'bg-white',
    //   iconBgColor: 'bg-primary',
    //   textColor: 'text-black'
    // },
    {
      id: 'behance',
      title: 'Behance',
      url: 'https://www.behance.net/shalinip5',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M3.33301 16.0002C3.33301 10.029 3.33301 7.04348 5.18799 5.18848C7.04299 3.3335 10.0286 3.3335 15.9997 3.3335C21.9707 3.3335 24.9563 3.3335 26.8114 5.18848C28.6663 7.04348 28.6663 10.029 28.6663 16.0002C28.6663 21.9712 28.6663 24.9568 26.8114 26.8119C24.9563 28.6668 21.9707 28.6668 15.9997 28.6668C10.0286 28.6668 7.04299 28.6668 5.18799 26.8119C3.33301 24.9568 3.33301 21.9712 3.33301 16.0002Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M9.00098 15.9802V12.0067C9.00098 11.6306 9.30971 11.3257 9.69054 11.3257H12.3276C12.9141 11.3257 13.5169 11.4266 13.954 11.8128C14.4216 12.226 14.875 12.866 14.8525 13.7214C14.8264 14.719 14.098 15.898 13.0307 15.9802C11.9635 16.0623 10.9607 15.9802 9.00098 15.9802ZM9.00098 15.9802V19.9568C9.00098 20.333 9.30975 20.6375 9.69056 20.6412C11.2115 20.6558 12.0964 20.7098 13.0307 20.6379C14.098 20.5556 14.8264 19.3766 14.8525 18.379C14.875 17.5236 14.4216 16.8836 13.954 16.4704C13.5169 16.0842 12.9141 15.9832 12.3276 15.9832L9.00098 15.9802ZM22.3937 19.9542C21.8094 20.5203 18.9634 21.6392 17.9381 18.6942C17.8316 18.4002 17.7468 17.766 17.7962 17.2762M17.7962 17.2762C17.8806 16.442 18.2488 15.272 19.6152 14.7946C21.572 14.1108 22.8025 16.0088 23.1212 17.2762H17.7962ZM19.4516 12.0014H21.2652" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      bgColor: 'bg-white',
      iconBgColor: 'bg-primary',
      textColor: 'text-black'
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shalini-p-35b9891b1/',
      icon: <Linkedin size={32} className='text-primary'/>,
      bgColor: 'bg-primary',
      iconBgColor: 'bg-white',
      textColor: 'text-white'
    },
    // {
    //   id: 'youtube',
    //   title: 'YouTube',
    //   url: 'https://www.youtube.com/@GunalDesigns',
    //   icon: <Youtube size={32}/>,
    //   bgColor: 'bg-primary',
    //   iconBgColor: 'bg-white',
    //   textColor: 'text-white'
    // },
    {
      id: 'contact',
      title: 'Get In Touch',
      url: '/contact-us',
      icon: <ArrowUpRight size={32}/>,
      bgColor: 'bg-white',
      iconBgColor: 'bg-primary',
      textColor: 'text-black'
    }
  ];

  const handleCardClick = (card: SocialCard) => {
    if (card.id === 'contact') {
      // Navigate to contact page for internal link
      window.location.href = card.url;
    } else {
      // Open external links in new tab
      window.open(card.url, '_blank');
    }
  };

  return (
    <div className="w-full gray-bg py-8 sm:py-12 lg:py-16 lg:px-12">
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6">
        <main>
        <p className="graytext mb-4 lg:mb-6 sm:mb-4">[04] — Contact Me</p>
        <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8 text-black'>I'm all over the internet</h1>
        <div className="grid grid-cols-12 lg:gap-6 gap-4 sm:gap-4 mt-12 sm:mt-24">
          {socialCards.map((card) => (
            <div key={card.id} className="col-span-12 sm:col-span-4">
              <div 
                className={`${card.bgColor} min-h-[300px] h-full ${card.textColor} p-6 flex flex-col justify-between rounded-xl overflow-hidden custom-card cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02]`}
                onClick={() => handleCardClick(card)}
              >
                <p className='metrics lg:text-[32px] text-[24px] sm:text-[24px] font-semibold lg:font-normal sm:font-medium'>{card.title}</p>
                <div className='flex justify-end'>
                  <div className={`rounded-full w-16 h-16 flex items-center justify-center ${card.iconBgColor} ${card.id === 'youtube' ? 'text-black' : 'text-white'}`}>
                    {card.icon}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        </main>
      </div>
    </div>
  );
}