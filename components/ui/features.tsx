import React from 'react';
import { FaFileAlt, FaUniversity, FaCopy, FaRecycle } from 'react-icons/fa';

const Features = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Trade - Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-linear-to-r from-blue-900 to-blue-500 text-white p-8 rounded-2xl">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6">
              <FaFileAlt className="text-blue-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-4">
              (LC) Automation
            </h3>
            <p className="text-blue-100 leading-relaxed">
              Digitize and manage the full LC lifecycle — from creation to approval, tracking, and closing.
            </p>
          </div>

          {/* Feature 2 - Bank Bidding & Integration */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <FaUniversity className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Bank Bidding & Integration
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Connect with multiple banks for LC bids, sync data, and enable real-time communication between parties.
            </p>
          </div>

          {/* Feature 3 - Smart Trade Documentation */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <FaCopy className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Smart Trade Documentation
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Auto-generate, upload, and verify essential trade documents like invoices, B/L, and packing lists with AI assistance.
            </p>
          </div>

          {/* Feature 4 - Compliance & Audit Trails */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <FaRecycle className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Compliance & Audit Trails
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Ensure regulatory checks (like KYC, sanctions) and maintain full logs for every action taken in the trade workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;