import './my-toolbox.css'

export default function MyToolboxPage() {
  return (
    <div className="w-full gray-bg">
      <div className="mx-auto mt-0 max-w-8xl px-4 sm:px-6 py-8 sm:py-12 lg:py-16 lg:px-12">
        <main>
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="graytext mb-4 sm:mb-6 text-sm sm:text-base">[02] — Tools Knowledge</p>
                <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-left sm:text-left mb-4 sm:mb-8'>Creative Tools</h1>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl flex items-center mb-4 sm:mb-6">
                  <div className='me-4 sm:me-5 flex items-center justify-center bg-white rounded flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 overflow-hidden'>
                    <img src="./images/vscode.svg" alt="Framer Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className='flex flex-col justify-center gap-1 sm:gap-3'>
                    <h2 className='text-xl sm:text-2xl lg:text-3xl sm:font-semibold lg:font-normal font-semibold'>VS Code</h2>
                    <p className='font-normal text-gray text-sm sm:text-base'>Code Editor</p>
                  </div>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl flex items-center mb-4 sm:mb-6">
                  <div className='me-4 sm:me-5 flex items-center justify-center bg-white rounded flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 overflow-hidden'>
                    <img src="./images/figma-logo.svg" alt="Figma Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className='flex flex-col justify-center gap-1 sm:gap-3'>
                    <h2 className='text-xl sm:text-2xl lg:text-3xl sm:font-semibold lg:font-normal font-semibold'>Figma</h2>
                    <p className='font-normal text-gray text-sm sm:text-base'>UI/UX Design Tool</p>
                  </div>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl flex items-center mb-4 sm:mb-6">
                  <div className='me-4 sm:me-5 flex items-center justify-center bg-white rounded flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 overflow-hidden'>
                    <img src="./images/photoshop-logo.png" alt="Photoshop Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className='flex flex-col justify-center gap-1 sm:gap-3'>
                    <h2 className='text-xl sm:text-2xl lg:text-3xl sm:font-semibold lg:font-normal font-semibold'>Adobe Photoshop</h2>
                    <p className='font-normal text-gray text-sm sm:text-base'>Professional photo editing tool</p>
                  </div>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl flex items-center mb-4 sm:mb-6">
                  <div className='me-4 sm:me-5 flex items-center justify-center bg-white rounded flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 overflow-hidden'>
                    <img src="./images/github.svg" alt="Davinci Logo" className="w-full h-full object-contain"/>
                  </div>
                  <div className='flex flex-col justify-center gap-1 sm:gap-3'>
                    <h2 className='text-xl sm:text-2xl lg:text-3xl sm:font-semibold lg:font-normal font-semibold'>GitHub</h2>
                    <p className='font-normal text-gray text-sm sm:text-base'>Version Control System</p>
                  </div>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl flex items-center mb-4 sm:mb-6">
                  <div className='me-4 sm:me-5 flex items-center justify-center bg-white rounded flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 overflow-hidden'>
                    <img src="./images/bitbucket.svg" alt="Davinci Logo" className="w-full h-full object-contain"/>
                  </div>
                  <div className='flex flex-col justify-center gap-1 sm:gap-3'>
                    <h2 className='text-xl sm:text-2xl lg:text-3xl sm:font-semibold lg:font-normal font-semibold'>Bitbucket</h2>
                    <p className='font-normal text-gray text-sm sm:text-base'>Git Repository</p>
                  </div>
                </div>
              </div>
            </div>
        </main>
      </div>
    </div>
  );
}
