import React from 'react';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FaGoogle, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 overflow-hidden">
      {/* Background gradient matching Figma */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(228,236,255,0.72)] to-[rgba(234,240,255,0)]"></div>
      
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          {/* Left Column - Company Info */}
          <div className="space-y-6">
            <h3 className="text-heading-1">
              Tredora<span className="text-blue-600">.io</span>
            </h3>
            <p className="text-[#63657E] text-lg leading-8">
              Build Fast. Publish Anywhere. Scale Without Limits.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#63657E] text-xl">
                <MdEmail className="w-6 h-6" />
                support@tredario.com
              </div>
              <div className="flex items-center gap-3 text-[#63657E] text-xl">
                <MdPhone className="w-6 h-6" />
                548 457 3695 55
              </div>
            </div>
          </div>

          {/* Second Column - Home Links */}
          <div className="space-y-6">
            <h4 className="text-[#090F4E] text-2xl">
              Home
            </h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">About us</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">Features</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">Blogs</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">Faqs</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">Contact Us</a></li>
            </ul>
          </div>

          {/* Third Column - Pages Links */}
          <div className="space-y-6">
            <h4 className="text-[#090F4E] text-2xl">
              Pages
            </h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">About</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">feature</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">blogs</a></li>
              <li><a href="#" className="text-[#63657E] hover:text-[#090F4E] text-lg cursor-pointer">Contact Us</a></li>
            </ul>
          </div>

          {/* Right Column - Address & Social */}
          <div className="space-y-6">
            <h4 className="text-[#090F4E] text-2xl">
              Our Address
            </h4>
            <div className="flex items-start gap-3">
              <MdLocationOn className="w-6 h-6 mt-1 text-[#63657E]" />
              <div>
                <p className="text-[#63657E] text-sm leading-7">
                  Address: 123 Fintech Avenue, New York, NY 10001
                </p>
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <a href="#" className="text-[#63657E] hover:text-[#090F4E] cursor-pointer">
                <FaGoogle className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#63657E] hover:text-[#090F4E] cursor-pointer">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#63657E] hover:text-[#090F4E] cursor-pointer">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#63657E] hover:text-[#090F4E] cursor-pointer">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8">
          <p className="text-[#63657E] text-base">
            Copyright ©2025 Tredora.io. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}