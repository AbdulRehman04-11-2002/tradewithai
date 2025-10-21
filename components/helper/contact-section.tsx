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
    <div className="py-16 px-6">
      <div className="max-w-5xl mx-auto pb-16 pt-8 px-8 text-center" style={{ backgroundColor: '#e7f5ff', borderRadius: '30px' }}>
        {/* Main heading - Poppins SemiBold, 36px, #090F4E */}
        <h2 className="text-4xl font-semibold text-[#090F4E] mb-8" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>
          Contact Us
        </h2>
        
        {/* Subheading - Poppins Medium, 14px, black */}
        <h3 className="text-sm font-medium text-black mb-4" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>
          Need Help or Want a Demo?
        </h3>
        
        {/* Description - Roboto Regular, 18px, #63657E, line-height 30px */}
        <p className="text-lg text-[#63657E] mb-12 max-w-2xl mx-auto" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '30px' }}>
          Our team is here to support your digital trade journey. Reach out to us for product inquiries, 
          partnership opportunities, or personalized demos.
        </p>

        {/* Contact information - Poppins Regular, 14px, black */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-black" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>
              📧 Email: support@tredario.com
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-black" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>
              📞 Phone: +1 (800) 456-7890
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-black" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>
              📍 Address: 123 Fintech Avenue, New York, NY 10001
            </span>
          </div>
        </div>

        {/* Contact form */}
        <div className="max-w-md mx-auto">
          <div className="flex bg-white rounded-full shadow-sm border border-gray-200 overflow-hidden">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email us to receive a demo"
              className="flex-1 px-6 py-4 text-gray-600 focus:outline-none"
              style={{ 
                fontFamily: 'Poppins', 
                fontWeight: 400, 
                fontSize: '14px',
                color: 'rgba(11,7,87,0.2)'
              }}
            />
            <button
              onClick={handleSubmit}
              className="text-white p-4 rounded-full w-12 h-12 mt-1 mr-2 transition-colors duration-200 flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: '#293FCC' }}
            >
              <IoIosArrowForward className='text-3xl font-bold'/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}