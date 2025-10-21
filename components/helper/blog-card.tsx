import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BlogCardProps {
  title: string;
  date: string;
  link: string;
  gradient?: string;
  image?: string;
  brand?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ title, date, link, gradient, image, brand }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className={`h-48 relative overflow-hidden ${gradient ? gradient : 'bg-gray-100'}`}>
        {brand ? (
          <div className="absolute inset-0 p-6 text-white flex flex-col justify-center">
            <div className="text-2xl font-bold mb-4">{brand}</div>
          </div>
        ) : image ? (
          <Image src={image} width={500} height={500} alt="blog" className="object-cover w-full h-full" />
        ) : null}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
        <div className="flex justify-between items-center">
          <Link href={link} className="text-blue-700 hover:text-blue-800 font-medium cursor-pointer">Read More...</Link>
          <span className="text-gray-500 text-sm">{date}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
