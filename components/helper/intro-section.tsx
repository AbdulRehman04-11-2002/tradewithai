import Image from 'next/image';
import React from 'react';
import { FaPlay } from "react-icons/fa";

const IntroSection = () => {
  return (
    <section className="bg-white py-10">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <Image 
            src="/assets/Logos.svg" 
            alt="Partner logos" 
            width={200}
            height={200}
            className="w-full max-w-4xl mx-auto opacity-60"
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-20">
          {/* Left Content */}
          <div className="lg:w-1/2 lg:mt-20">
            <div className="mb-6">
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                Why US
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-3xl font-bold text-gray-900 mb-8 leading-tight">
              Why Tredora.Io Above All?
            </h2>
            
            <p className="text-md lg:w-120 text-gray-600 leading-relaxed mb-8">
              Tredario is a powerful, headless content management system purpose-built for fintech and trade industries. Our platform removes the technical barriers from managing complex financial workflows — helping businesses digitize faster, reduce manual errors, and stay compliant. Whether you&apos;re a logistics company, a bank, or a trading firm, Tredario empowers you to manage operations and content at scale — securely, intuitively, and without writing a single line of code.
            </p>
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2 relative">
        <Image src="/assets/line.svg" alt='line' width={800} height={200} className='relative z-10 mb-[-288px]'/>
            <Image src="/assets/intro.svg" alt="intro image" width={500} height={500} className="w-full max-w-lg mb-[-18px] relative z-10"/>
            <div className="bg-white p-4 w-4/5 rounded-2xl shadow-xl relative z-20 -mt-16">
              <h3 className="text-xl text-center justify-center font-bold text-gray-900 mb-4">
                Discover your journey, Book a demo now
              </h3>
              
              <p className="text-gray-600 mb-6">
                Explore the headless cms with us to make your workflow easier
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-medium">
                  Explore
                </button>
                <button className="flex items-center text-gray-700 hover:text-gray-900 font-medium">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                    <FaPlay className='text-white'/>                   
                  </div>
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;