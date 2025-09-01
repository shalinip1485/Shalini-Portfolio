import styles from './hero.module.css';
import Band from '../hero-badge/page';
import Link from 'next/link';

export default function HeroPage() {
  return (
    <div className="w-full min-h-75 overflow-hidden">
      {/* Alternative 1: Media query approach - only show on screens 1200px+ */}
      <div className="hidden" style={{ 
        position: 'absolute', 
        top: 0, 
        right: 0, 
        zIndex: 9999, 
        pointerEvents: 'none',
        width: '700px',
        height: '100vh',
        overflow: 'visible',
        display: 'none'
      }}>
        <div style={{ 
          position: 'relative',
          width: '100%',
          height: '100vh',
          pointerEvents: 'auto',
          overflow: 'visible'
        }}>
          <Band />
        </div>
      </div>

      {/* Alternative 2: Responsive positioning - adjust right offset */}
      <div className="hidden lg:block" style={{ 
        position: 'absolute', 
        top: 0, 
        right: '-100px', // Adjust this value to move it further right
        zIndex: 9999, 
        pointerEvents: 'none',
        width: '700px',
        height: '100vh',
        overflow: 'visible'
      }}>
        <div style={{ 
          position: 'relative',
          width: '100%',
          height: '100vh',
          pointerEvents: 'auto',
          overflow: 'visible'
        }}>
          <Band />
        </div>
      </div>

      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12">
        <main className={styles.hero}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[80vh] text-center sm:text-left">
            <div className="lg:col-span-7 flex flex-col items-center sm:items-start">
              <span className='hidden sm:flex items-center gap-2 mb-4 text-base sm:text-base md:text-base'>
                <div className={`${styles.greendot} w-3 h-3 sm:w-4 sm:h-4 rounded-full`}></div>
                Available for Hire
              </span>
              <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center sm:text-left mb-4 sm:mb-8'>
                Hey, I'm Shalini — a <span className='text-primary'>Frontend Developer </span>. Building clean, scalable, and user-friendly web interfaces.
              </h1>
              <span className='flex flex-col sm:flex-row gap-4 sm:gap-16 text-sm sm:text-base md:text-lg'>
                <p className={`${styles.graytext}`}> (Present 2025) </p>
                <p className='text-center sm:text-left'>Additionally Building MVP's with Vibe-Coding</p>
              </span>
              <Link href="/about">
              <div className="more-about-me mt-4 sm:mt-8 w-full flex justify-center sm:justify-start">
                <button className={styles.moreAboutMeBtn}>
                  <span className='text-sm sm:text-base'>More about me</span>
                  <span className={styles.arrowCircle}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M7 7H17V17" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 17L17 7" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </div>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}