import React from 'react';
import Image from 'next/image';

interface MetricCardProps {
  iconSrc: string;
  title: string;
  value: string;
  bgColor: string;
  iconBgColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ iconSrc, title, value, bgColor, iconBgColor }) => (
  <div className={`p-[27px] rounded-[9px] ${bgColor} shadow-[0px_11.284px_14.67px_0px_rgba(17,38,146,0.05)] w-full`}>
    <div className="flex flex-col items-center justify-center gap-[9px]">
      <div className={`w-10 h-10 rounded-full ${iconBgColor} flex items-center justify-center`}>
        <Image 
          src={iconSrc} 
          alt={title}
          width={24}
          height={24}
          className="w-6 h-6"
        />
      </div>
      <div className="text-center">
        <p className="text-[32px] font-normal text-[#232d42] mb-1" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
          {value}
        </p>
        <p className="text-[18px] font-semibold text-[#0f0f0f]" style={{ fontFamily: 'Roboto', fontWeight: 600 }}>
          {title}
        </p>
      </div>
    </div>
  </div>
);

export default MetricCard;
