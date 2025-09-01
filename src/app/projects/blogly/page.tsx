import React from 'react'
import './page.css';
import { BackButton } from '@/components/ui/back-button';

const BlogMVPPage = () => {
  return (
    <div className="w-full py-4 sm:py-8 lg:py-12">
      <BackButton />
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6 lg:px-12">
        <main>
          {/* Hero Image */}
          <img 
            src="../images/project-mock.png" 
            alt="Blog MVP Project Cover" 
            className="w-full h-auto rounded-lg"
          />
          
          <div className='px-0 lg:px-16 xl:px-24'>
            {/* Project Info Header */}
            <div className="flex flex-col lg:flex-row mt-8 sm:mt-12 lg:mt-16 gap-6 lg:gap-0 lg:justify-between lg:items-center">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="blogMvpIcon flex-shrink-0 w-4 h-4 sm:w-4 sm:h-4 lg:w-15 lg:h-15">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 450 450" fill="none">
  <path d="M96.0676 0.477106C99.8796 0.486236 103.691 0.472148 107.503 0.461186C114.952 0.44348 122.401 0.447206 129.849 0.458837C135.908 0.467902 141.966 0.469082 148.024 0.464742C148.889 0.464129 149.754 0.463516 150.646 0.462884C152.404 0.461605 154.162 0.460308 155.919 0.458994C172.37 0.447611 188.82 0.460665 205.271 0.482195C219.36 0.500064 233.448 0.49696 247.537 0.47852C263.932 0.457073 280.327 0.44871 296.722 0.460969C298.474 0.462244 300.225 0.463501 301.976 0.464742C303.268 0.465667 303.268 0.465667 304.586 0.466612C310.631 0.470053 316.676 0.464263 322.721 0.454824C330.097 0.443559 337.472 0.446738 344.848 0.467946C348.604 0.478397 352.361 0.482683 356.118 0.46935C373.617 0.412381 389.569 0.390098 405.375 8.8125C406.039 9.15507 406.704 9.49764 407.388 9.85059C412.733 12.6838 417.427 16.0402 422 20C423.189 20.8953 423.189 20.8953 424.402 21.8086C433.951 29.8639 440.901 41.2963 445 53C445.332 53.8685 445.664 54.737 446.007 55.6318C450.292 68.7724 449.571 82.4 449.523 96.0676C449.514 99.8795 449.528 103.691 449.539 107.503C449.557 114.952 449.553 122.401 449.541 129.849C449.532 135.908 449.531 141.966 449.535 148.024C449.536 148.889 449.536 149.754 449.537 150.646C449.538 152.404 449.54 154.162 449.541 155.919C449.552 172.37 449.539 188.82 449.518 205.271C449.5 219.36 449.503 233.448 449.521 247.537C449.543 263.932 449.551 280.327 449.539 296.722C449.538 298.474 449.536 300.225 449.535 301.976C449.534 303.268 449.534 303.268 449.533 304.586C449.53 310.631 449.536 316.676 449.545 322.721C449.556 330.097 449.553 337.472 449.532 344.848C449.522 348.604 449.517 352.361 449.531 356.118C449.588 373.617 449.61 389.569 441.188 405.375C440.845 406.039 440.502 406.704 440.149 407.388C437.316 412.733 433.96 417.427 430 422C429.403 422.793 428.806 423.586 428.191 424.402C420.136 433.951 408.704 440.901 397 445C396.131 445.332 395.263 445.664 394.368 446.007C381.228 450.292 367.6 449.571 353.932 449.523C350.12 449.514 346.309 449.528 342.497 449.539C335.048 449.557 327.599 449.553 320.151 449.541C314.092 449.532 308.034 449.531 301.976 449.535C301.111 449.536 300.246 449.537 299.354 449.537C297.596 449.538 295.838 449.54 294.081 449.541C277.63 449.552 261.18 449.539 244.729 449.518C230.64 449.5 216.552 449.503 202.463 449.521C186.068 449.543 169.673 449.551 153.278 449.539C151.527 449.538 149.775 449.537 148.024 449.535C147.163 449.535 146.301 449.534 145.414 449.533C139.369 449.53 133.324 449.536 127.279 449.545C119.903 449.556 112.528 449.553 105.153 449.532C101.396 449.522 97.639 449.517 93.8821 449.531C76.383 449.588 60.4308 449.61 44.625 441.188C43.9607 440.845 43.2965 440.502 42.6121 440.149C37.2675 437.316 32.5726 433.96 28 430C27.2072 429.403 26.4145 428.806 25.5977 428.191C16.0491 420.136 9.09921 408.704 5.00001 397C4.50168 395.697 4.50168 395.697 3.99329 394.368C-0.291828 381.228 0.428609 367.6 0.477115 353.932C0.486245 350.12 0.472154 346.309 0.461193 342.497C0.443487 335.048 0.447211 327.599 0.458843 320.151C0.467908 314.092 0.469088 308.034 0.464748 301.976C0.464135 301.111 0.463518 300.246 0.462886 299.354C0.461607 297.596 0.460317 295.838 0.459003 294.081C0.44762 277.63 0.460674 261.18 0.482204 244.729C0.500073 230.64 0.496966 216.552 0.478526 202.463C0.457079 186.068 0.448712 169.673 0.460971 153.278C0.462245 151.527 0.463507 149.775 0.464748 148.024C0.465365 147.163 0.465981 146.301 0.466617 145.414C0.470058 139.369 0.464269 133.324 0.45483 127.279C0.443565 119.903 0.446743 112.528 0.467952 105.153C0.478402 101.396 0.482689 97.639 0.469356 93.8821C0.412388 76.3835 0.38947 60.4301 8.81251 44.625C9.1558 43.96 9.4991 43.295 9.85279 42.6099C12.6874 37.2668 16.0225 32.5585 20 28C21.1582 26.5479 21.1582 26.5479 22.3399 25.0664C30.1965 15.6544 41.554 9.06062 53 5C53.8696 4.66665 54.7393 4.3333 55.6353 3.98985C68.7749 -0.291571 82.4018 0.428607 96.0676 0.477106ZM239.938 118.812C239.072 119.696 238.206 120.58 237.314 121.49C235.2 123.651 233.096 125.821 231 128C236.188 134.285 241.874 140.003 247.648 145.746C248.671 146.767 249.694 147.789 250.717 148.81C253.388 151.477 256.061 154.141 258.736 156.805C261.473 159.531 264.207 162.261 266.941 164.99C272.291 170.33 277.645 175.666 283 181C294.224 175.602 304.81 162.779 309.008 151.227C312.512 139.703 311.135 129.897 305.527 119.188C300.095 110.764 291.857 104.332 282 102C264.357 98.4988 251.716 106.559 239.938 118.812ZM205.591 153.122C204.886 153.814 204.18 154.506 203.454 155.22C202.68 155.989 201.907 156.759 201.11 157.552C200.295 158.355 199.48 159.159 198.641 159.986C195.933 162.66 193.233 165.341 190.535 168.023C189.614 168.938 188.693 169.852 187.744 170.794C183.369 175.137 178.998 179.483 174.633 183.836C169.602 188.852 164.557 193.854 159.499 198.842C155.114 203.169 150.749 207.515 146.39 211.868C144.537 213.713 142.678 215.553 140.813 217.386C138.198 219.959 135.607 222.553 133.02 225.154C131.862 226.278 131.862 226.278 130.682 227.425C125.663 232.532 123.405 236.993 122 244C121.839 244.77 121.677 245.541 121.511 246.335C121.091 248.431 120.735 250.53 120.395 252.641C120.201 253.797 120.201 253.797 120.004 254.976C119.736 256.585 119.472 258.195 119.21 259.806C118.811 262.26 118.399 264.712 117.986 267.164C117.726 268.739 117.466 270.315 117.207 271.891C117.085 272.616 116.963 273.341 116.838 274.088C115.446 281.916 115.446 281.916 117.813 289.188C121.163 293.626 121.163 293.626 126 296C135.581 295.915 145.127 294.189 154.55 292.581C156.89 292.185 159.234 291.81 161.578 291.436C163.091 291.181 164.604 290.925 166.117 290.668C166.806 290.561 167.495 290.453 168.204 290.342C177.489 288.698 182.939 283.495 189.322 277.019C190.123 276.218 190.924 275.418 191.749 274.593C194.38 271.96 197.001 269.316 199.621 266.672C201.449 264.838 203.277 263.006 205.106 261.174C209.418 256.851 213.724 252.523 218.026 248.191C222.927 243.256 227.836 238.33 232.746 233.405C242.84 223.279 252.924 213.143 263 203C259.506 198.852 255.956 194.829 252.128 190.983C251.214 190.062 250.3 189.142 249.358 188.194C248.38 187.213 247.401 186.234 246.422 185.254C245.404 184.233 244.386 183.211 243.368 182.19C241.248 180.064 239.127 177.941 237.004 175.819C234.28 173.094 231.562 170.363 228.846 167.63C226.753 165.526 224.656 163.426 222.557 161.328C221.552 160.322 220.549 159.314 219.547 158.305C218.154 156.903 216.755 155.507 215.355 154.112C214.163 152.917 214.163 152.917 212.946 151.699C209.556 148.739 208.422 150.324 205.591 153.122ZM107.688 340.125C105.391 344.038 104.8 347.482 105 352C106.611 356.742 108.875 359.215 113 362C116.229 363.076 118.573 363.134 121.97 363.147C123.842 363.158 123.842 363.158 125.751 363.169C127.137 363.172 128.522 363.174 129.907 363.177C131.364 363.183 132.821 363.19 134.278 363.197C139.066 363.218 143.853 363.228 148.641 363.238C150.289 363.242 151.938 363.246 153.587 363.251C161.334 363.27 169.081 363.284 176.828 363.292C185.766 363.302 194.705 363.328 203.643 363.369C210.555 363.399 217.466 363.414 224.378 363.417C228.504 363.419 232.631 363.428 236.757 363.453C240.642 363.477 244.525 363.481 248.409 363.471C249.832 363.47 251.255 363.477 252.677 363.49C263.062 363.648 263.062 363.648 272 359C274.733 355.538 275.824 352.407 276 348C274.488 343.384 272.827 340.039 269 337C265.157 335.137 262.072 334.747 257.82 334.739C255.955 334.729 255.955 334.729 254.052 334.718C252.682 334.72 251.312 334.723 249.942 334.725C248.493 334.721 247.043 334.716 245.594 334.71C241.665 334.696 237.735 334.696 233.805 334.698C230.522 334.699 227.24 334.695 223.957 334.69C216.211 334.679 208.466 334.678 200.72 334.684C192.734 334.69 184.748 334.678 176.762 334.657C169.901 334.639 163.039 334.633 156.178 334.636C152.082 334.638 147.986 334.636 143.891 334.622C140.038 334.609 136.187 334.611 132.335 334.624C130.923 334.626 129.511 334.624 128.1 334.615C126.169 334.605 124.238 334.615 122.307 334.626C120.687 334.626 120.687 334.626 119.036 334.625C114.394 335.198 111.107 336.983 107.688 340.125ZM308.125 340.562C305.427 344.044 305.402 347.38 305.652 351.668C306.128 354.861 306.811 356.6 309 359C314.881 363.182 319.451 363.593 326.562 363.438C327.482 363.445 328.402 363.452 329.35 363.459C334.631 363.41 338.458 362.976 343 360C346.899 355.679 348.36 353.005 348.285 347.098C347.699 342.786 345.102 339.968 341.938 337.188C337.265 334.324 332.482 334.78 327.188 334.75C326.297 334.729 325.407 334.709 324.49 334.688C317.586 334.647 313.396 335.865 308.125 340.562Z" fill="url(#paint0_linear_1_3)"/>
  <defs>
    <linearGradient id="paint0_linear_1_3" x1="225" y1="0.402588" x2="225" y2="449.597" gradientUnits="userSpaceOnUse">
      <stop stop-color="#9952F2"/>
      <stop offset="1" stop-color="#6701EF"/>
    </linearGradient>
  </defs>
</svg>
                </div>
                <h2 className='text-lg sm:text-xl lg:text-2xl font-semibold'>BlogMVP</h2>
              </div>
              
              {/* Project Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6 text-center lg:text-left">
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Industry</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>Content Creation</p>
                </div>
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Contribution</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>Full-Stack Development</p>
                </div>
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Duration</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>3 – 4 Weeks</p>
                </div>
                <div>
                  <p className='text-gray-500 text-sm sm:text-base'>Platform</p>
                  <p className='text-base sm:text-lg lg:text-xl font-medium'>Web</p>
                </div>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className='mt-8 sm:mt-12 lg:mt-16 font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-left mb-4 sm:mb-6 lg:mb-8'>
              A Simple Way to Write, Manage & Share Blogs
            </h1>

            {/* Introduction */}
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 lg:mb-12'>
              Blog creators and small agencies often struggle between clunky CMS platforms or overly technical setups. <span className='text-black font-semibold'>Our goal was to build a lightweight blogging MVP</span> that balances simplicity with power—so writers can focus on content, not code.
            </p>

            {/* Challenges Section */}
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>Challenges</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 lg:mb-12'>
              How might we design a blogging tool that’s intuitive, distraction-free, SEO-friendly, and collaborative—without overwhelming users with unnecessary complexity?
            </p>

            {/* The Proposal Section */}
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>The Proposal</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-600 mb-4'>
              A minimal but powerful blogging platform, combining:
            </p>
            <ul className='list-disc pl-5 sm:pl-6 mt-4 leading-7 sm:leading-8 lg:leading-10 space-y-2'>
              <li className='text-base sm:text-lg text-gray-600'>✍️ Rich Text + Markdown Editor</li>
              <li className='text-base sm:text-lg text-gray-600'>⚡ Next.js SEO-first design</li>
              <li className='text-base sm:text-lg text-gray-600'>🎨 Shadcn & Tailwind UI for modern styling</li>
              <li className='text-base sm:text-lg text-gray-600'>👥 Multi-author collaboration</li>
              <li className='text-base sm:text-lg text-gray-600'>🚀 Simple publishing workflow (draft → publish → share)</li>
            </ul>

            {/* Designed For Section */}
            <h2 className='mt-8 sm:mt-10 lg:mt-12 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>Designed For</h2>
            <p className='leading-7 sm:leading-8 lg:leading-10 text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 lg:mb-12'>
              BlogMVP is built for creators, small agencies, and freelancers. Whether you’re writing tutorials, publishing case studies, or managing multiple client blogs, the platform helps you create, manage, and scale your content with ease.
            </p>

            {/* Mock Image */}
            {/* <img 
              src="../images/blog-mvp-mock1.png" 
              className='mt-8 sm:mt-10 lg:mt-12 w-full h-auto rounded-lg' 
              alt="Blog MVP Mockup 1" 
            /> */}

            {/* Tech Stack */}
            <h2 className='mt-12 sm:mt-14 lg:mt-16 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>Tech Stack</h2>
            <ul className='list-disc pl-5 sm:pl-6 mt-4 leading-7 sm:leading-8 lg:leading-10 space-y-2'>
              <li className='text-base sm:text-lg text-gray-600'>React + Next.js → Scalable frontend with SEO-ready routing</li>
              <li className='text-base sm:text-lg text-gray-600'>Node.js Backend → Authentication, APIs, post management</li>
              <li className='text-base sm:text-lg text-gray-600'>Tailwind CSS + Shadcn → Clean, responsive UI components</li>
              <li className='text-base sm:text-lg text-gray-600'>Markdown Support → Flexible writing experience</li>
            </ul>

            {/* Insights Section */}
            <h2 className='mt-12 sm:mt-14 lg:mt-16 mb-4 sm:mb-6 text-xl sm:text-2xl lg:text-3xl font-bold'>Insights I Got…</h2>
            <div className='space-y-4 sm:space-y-6'>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>Writers need focus :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Distraction-free editors win over overloaded CMS platforms.</p>
              </div>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>Agencies need control :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Multi-author and multi-client flexibility is crucial.</p>
              </div>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>SEO can’t be ignored :</h3>
                <p className='text-base sm:text-lg text-gray-600'>SEO-first publishing flow is non-negotiable for visibility.</p>
              </div>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>UI consistency matters :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Shadcn + Tailwind provided speed and consistency.</p>
              </div>
            </div>

            {/* What I Learned Section */}
            <h1 className='font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-2 sm:mb-4 text-left mt-12 sm:mt-14 lg:mt-16'>
              What I Learned...
            </h1>
            <div className='space-y-4 sm:space-y-6'>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>MVP ≠ everything :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Focus on the 20% features that deliver 80% of the value.</p>
              </div>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>Design + Dev synergy :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Tailwind + Shadcn sped up UI development without compromise.</p>
              </div>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>Next.js SEO benefits :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Server-side rendering gave instant discoverability boost.</p>
              </div>
              <div>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>Writers love flexibility :</h3>
                <p className='text-base sm:text-lg text-gray-600'>Markdown + inline formatting gave them control and comfort.</p>
              </div>
            </div>

            {/* Final CTA Section */}
            <h1 className='font-bold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 text-center mt-12 sm:mt-14 lg:mt-16'>
              Ready to Blog Smarter?
            </h1>
            <p className='text-base sm:text-lg text-gray-600 text-center mb-8 sm:mb-10 lg:mb-12'>
              Let’s connect and shape the future of simple blogging together.
            </p>
            <div className="flex justify-center">
              <img 
                src="../images/shalini-img.jpeg" 
                className='w-auto  h-[400px] rounded-lg' 
                alt="Thank you illustration" 
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default BlogMVPPage