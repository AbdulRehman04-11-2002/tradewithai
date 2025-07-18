import Image from 'next/image'
import React from 'react'

export default function BlogSection() {
  return (
    <div className="py-36 px-4 bg-blue-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Latest Blogs
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-blue-900 to-purple-900 relative overflow-hidden">
             <Image src="/assets/sidebg.svg" width={500} height={500} alt='o'/>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Blog 1: How No-Code Platforms Are Revolutionizing Trade Finance
              </h3>
              <div className="flex justify-between items-center">
                <a href="#" className="text-blue-700 hover:text-blue-800 font-medium">
                  Read More...
                </a>
                <span className="text-gray-500 text-sm">16/6/25</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 bg-gray-100 relative overflow-hidden">
             <Image src="/assets/sidebg.svg" width={500} height={500} alt='o'/>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Blog 2: 5 Must-Have Features for a Trade-Ready CMS
              </h3>
              <div className="flex justify-between items-center">
                <a href="#" className="text-blue-700 hover:text-blue-800 font-medium">
                  Read More...
                </a>
                <span className="text-gray-500 text-sm">15/6/25</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-blue-600 to-blue-800 relative overflow-hidden">
              <div className="absolute inset-0 p-6 text-white">
                <div className="text-2xl font-bold mb-4">Tredora.io</div>
                
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                The Headless Ledger - Exploring automation & scalable CMS solutions.
              </h3>
              <div className="flex justify-between items-center">
                <a href="#" className="text-blue-700 hover:text-blue-800 font-medium">
                  Read More...
                </a>
                <span className="text-gray-500 text-sm">14/6/25</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="px-8 py-4 bg-blue-700 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200">
            View All Blogs
          </button>
        </div>
      </div>
    </div>
  )
}