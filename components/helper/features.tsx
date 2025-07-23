import React from 'react';
import { FaFileAlt, FaUniversity, FaCopy, FaRecycle } from 'react-icons/fa';
import FeaturesCard from './feature-card';

const Features = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Trade - Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeaturesCard
            title="(LC) Automation"
            description="Digitize and manage the full LC lifecycle — from creation to approval, tracking, and closing."
            icon={<FaFileAlt className="text-blue-700 text-2xl" />}
            bgGradient
          />
          <FeaturesCard
            title="Bank Bidding & Integration"
            description="Connect with multiple banks for LC bids, sync data, and enable real-time communication between parties."
            icon={<FaUniversity className="text-white text-2xl" />}
          />
          <FeaturesCard
            title="Smart Trade Documentation"
            description="Auto-generate, upload, and verify essential trade documents like invoices, B/L, and packing lists with AI assistance."
            icon={<FaCopy className="text-white text-2xl" />}
          />
          <FeaturesCard
            title="Compliance & Audit Trails"
            description="Ensure regulatory checks (like KYC, sanctions) and maintain full logs for every action taken in the trade workflow."
            icon={<FaRecycle className="text-white text-2xl" />}
          />
        </div>
      </div>
    </section>
  );


};



export default Features;