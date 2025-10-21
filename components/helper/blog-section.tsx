import React from 'react';
import BlogCard from './blog-card';

export default function BlogSection() {
  return (
    <div className="py-36 px-4 bg-blue-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Latest Blogs
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <BlogCard
            title="Blog 1: How No-Code Platforms Are Revolutionizing Trade Finance"
            date="16/6/25"
            link="#"
            gradient="bg-gradient-to-br from-blue-900 to-purple-900"
            image="/assets/preview.svg"
          />
          <BlogCard
            title="Blog 2: 5 Must-Have Features for a Trade-Ready CMS"
            date="15/6/25"
            link="#"
            image="/assets/sidebg.svg"
          />
          <BlogCard
            title="The Headless Ledger - Exploring automation & scalable CMS solutions."
            date="14/6/25"
            link="#"
            gradient="bg-gradient-to-br from-blue-600 to-blue-800"
            image="/assets/intro.svg"
          />
          
        </div>
        <div className="text-center">
          <button className="px-8 py-4 bg-blue-700 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200 cursor-pointer">
            View All Blogs
          </button>
        </div>
      </div>
    </div>
  );
}