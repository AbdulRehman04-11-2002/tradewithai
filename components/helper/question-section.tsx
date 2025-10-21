import React, { useState } from 'react';
import { faqItems } from '@/data/mockData';

export default function QuestionSection() {
  const [expandedItem, setExpandedItem] = useState<number>(1);
  
  const toggleExpanded = (id:number) => {
    setExpandedItem(expandedItem === id ? 1 : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 bg-white">
      <div className="text-center mb-8">
        <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
          Frequently Asked Questions
        </div>
        <h2 className="text-3xl font-bold text-gray-900">
          Have any thoughts? Look here
        </h2>
      </div>

      <div className="space-y-4">
        {faqItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden"
          >
            <button
              onClick={() => toggleExpanded(item.id)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <span className="text-xl font-medium text-gray-900">
                {item.question}
              </span>
              <span className="text-2xl text-gray-500 font-light">
                {expandedItem === item.id ? '−' : '+'}
              </span>
            </button>
            
            {expandedItem === item.id && item.answer && (
              <div className="px-6 pb-4">
                <p className="text-gray-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}