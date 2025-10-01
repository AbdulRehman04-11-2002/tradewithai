import React from 'react';
import Image from 'next/image';

export default function OnBoardingLayout({children}: {children: React.ReactNode;}) {
  return (
    <div className="min-h-screen bg-[#F7F8FA] relative">
      <div className="absolute top-7 left-7 z-10">
        <div className="w-14 h-14 flex items-center justify-center ">
          <Image src="/assets/logo.svg" alt="Logo" width={52} height={52} />
        </div>
      </div>
      {children}
    </div>
  );
}