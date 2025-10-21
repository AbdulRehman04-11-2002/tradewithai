import React, { useState } from 'react';
import { FaCheck } from "react-icons/fa6";
import { products , categories } from '@/data/mockData';
import Image from 'next/image';

const ExploreSection = () => {

  const [activeCategory, setActiveCategory] = useState('All Categories');
  const filteredProducts = activeCategory === 'All Categories' ? products : products.filter(product => product.category === activeCategory);

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-poppins font-semibold text-gray-900 text-center mb-16 max-w-5xl mx-auto leading-tight">
          Let&apos;s Explore Our New and upcoming products Theme and Templates
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeCategory === category ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className={`${product.bgColor} h-48 p-6 flex items-center justify-center relative`}>
                <Image
                  src={product.image}
                  alt={product.title}
                  layout='fill'
                  objectFit="cover"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-normal text-gray-900 mb-4">
                  {product.title}
                </h3>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                    Preview
                  </span>
                  <span className="text-gray-500 font-medium cursor-pointer underline">
                    Learn more
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="">
                    <span className="bg-blue-600 flex items-center gap-1 text-white px-3 py-1 rounded text-sm font-medium">
                    <FaCheck />
                      SDK
                    </span>
                  </div>
                  <span className="text-gray-500 font-medium cursor-pointer hover:underline border border-gray-300 px-3 py-1 rounded">
                    Source code
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-blue-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;