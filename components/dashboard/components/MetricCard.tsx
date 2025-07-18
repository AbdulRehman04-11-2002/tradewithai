import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  bgColor: string;
  iconColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ icon: Icon, title, value, bgColor, iconColor }) => (
  <div className={`p-7 rounded-lg ${bgColor}`}>
    <div className="flex flex-col items-center justify-between">
      <Icon className={`w-8 h-8 ${iconColor}`} />
      <div>
        <p className="text-2xl text-center font-bold text-gray-900">{value}</p>
        <p className="text-sm text-center font-bold text-gray-600 mt-1">{title}</p>
      </div>
    </div>
  </div>
);

export default MetricCard;
