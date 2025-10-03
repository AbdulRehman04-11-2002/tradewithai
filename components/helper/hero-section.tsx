import Image from 'next/image';
import React from 'react';
import { FaPlay } from "react-icons/fa";
import { FaRegCirclePlay } from "react-icons/fa6";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white min-h-screen flex items-center">
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              The No-Code Headless CMS That Lets You Build, Manage, and Launch Financial Products
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              A powerful platform designed for fintech and trade teams to configure and deploy banking modules in minutes using modular, API-ready components.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">
                Sign Up
              </button>
              <button className="flex items-center text-gray-700 hover:text-gray-900 font-medium transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="flex items-center justify-center mr-3">
                  <FaRegCirclePlay className='text-blue-500'/>
                </div>
                View Demo
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end relative">
            <Image src="/assets/sidebg.svg" width={600} height={600} alt='sidebg' className='relative z-0' />
            <div className="absolute bottom-4 right-4 lg:bottom-0 lg:right-10 transform -translate-y-1/2 lg:-translate-y-1/6 z-10">
              <button className="bg-green-500 text-white px-4 py-2 lg:px-6 lg:py-3 rounded-full font-medium flex items-center gap-2 shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                Watch Tutorial
                <div className="flex items-center justify-center">
                  <FaPlay className='text-black'/>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
