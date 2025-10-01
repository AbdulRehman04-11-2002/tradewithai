'use client'

import React from 'react';
import { cn } from '@/lib/utils';
import { TAB_CONFIG, TabType } from '@/utils/bankTableConfig';
import { TabNavigationProps } from '@/interfaces/interface';

export const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex w-full px-6">
      {Object.entries(TAB_CONFIG).map(([key, config]) => (
        <button
          key={key}
          onClick={() => onTabChange(key as TabType)}
          className={cn(
            "flex-1 px-6 py-3 text-lg font-bold rounded-tl-[4px] rounded-tr-[4px] border-t border-l border-r transition-all",
            activeTab === key 
              ? "bg-[#293fcc] text-white" 
              : "bg-white text-black border-[#dbdbdb]"
          )}
        >
          {config.label}
        </button>
      ))}
    </div>
  );
};
