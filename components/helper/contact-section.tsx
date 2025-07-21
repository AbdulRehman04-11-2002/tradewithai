import React, { useState } from 'react';
import { IoIosArrowForward } from "react-icons/io";

export default function ContactSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email) {
      console.log('Email submitted:', email);
      setEmail('');
    }
  };

  return (
    <div className="bg-blue-50 py-16 px-6 ">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Contact Us
        </h2>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Need Help or Want a Demo?
        </h3>
        
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Our team is here to support your digital trade journey. Reach out to us for product inquiries, 
          partnership opportunities, or personalized demos.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            <span className="text-gray-700">
              <span className="font-medium">Email:</span> support@tredario.com
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            <span className="text-gray-700">
              <span className="font-medium">Phone:</span> +1 (800) 456-7890
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            <span className="text-gray-700">
              <span className="font-medium">Address:</span> 123 Fintech Avenue, New York, NY 10001
            </span>
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <div className="flex bg-white rounded-full shadow-sm border border-gray-200 overflow-hidden">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email us to receive a demo"
              className="flex-1 px-6 py-4 text-gray-600 placeholder-gray-400 focus:outline-none"
            />
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full w-12 h-12 mt-1 mr-2 transition-colors duration-200 flex items-center justify-center"
            >
                <IoIosArrowForward className='text-3xl font-bold'/>

            </button>
          </div>
        </div>
      </div>
    </div>
  );
}