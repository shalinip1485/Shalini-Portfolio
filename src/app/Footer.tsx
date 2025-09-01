import React from 'react';

export default function Footer() {
  return (
    <div className="w-full footer-bg py-8 sm:py-12 lg:py-8 lg:px-12">
      <div className="mt-2 max-w-8xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end text-center lg:text-left">
          <p className='text-white mb-4 lg:mb-0 lg:order-2 hidden lg:block'>©2025 Shalini's Portfolio. All designs were harmed in the making of this site</p>
          <p className='text-gray lg:order-1'>90% caffeine, 10% Git commits, and just enough CSS wizardry to make it shine.</p>
        </div>
      </div>
    </div>
  );
}