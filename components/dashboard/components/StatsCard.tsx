import React from 'react';
import { IconType } from 'react-icons';

interface StatsCardProps {
  icon: IconType;
  title: string;
  value: string;
  bgColor: string;
  iconColor: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ icon: Icon, title, value, bgColor, iconColor }) => (
  <div className="flex items-center border-r border-[#eaeaea] pr-6">
    <div className={`p-4 rounded-[16px] ${bgColor} opacity-65 mr-4`}>
      <Icon className={`w-6 h-6 ${iconColor}`} />
    </div>
    <div>
      <p className="text-[16px] text-[#92959e] font-medium mb-1" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
        {title}
      </p>
      <p className="text-[20px] font-normal text-[#15192c]" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        {value}
      </p>
    </div>
  </div>
);

export default StatsCard;
