import React from 'react';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FaTwitter, FaPinterest, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">
              Tredora<span className="text-blue-600">.io</span>
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Build Fast. Publish Anywhere.<br />
              Scale Without Limits.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <MdEmail className="w-4 h-4" />
                support@tredario.com
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <MdPhone className="w-4 h-4" />
                548 457 3695 55
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">Home</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">About us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Features</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Blogs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Faqs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Contact Us</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">Pages</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">About</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">feature</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">blogs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Contact Us</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">Our Address</h4>
            <div className="flex items-start gap-2">
              <MdLocationOn className="w-4 h-4 mt-0.5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Address:</span> 123 Fintech Avenue, New York, NY 10001
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <FaPinterest className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

          <p className="text-sm text-gray-600 mt-18 mb-1 text-start">
            Copyright ©2025 Tredora.io. All Rights Reserved
          </p>
      </div>
    </footer>
  );
}