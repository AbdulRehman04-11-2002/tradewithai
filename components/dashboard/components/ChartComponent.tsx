import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CHART_DATA, CHART_CONFIG } from '@/utils/chartConstants';

const ChartComponent = () => (
  <div className="bg-white p-6 rounded-[16px] shadow-sm w-full">
    <div className="flex items-center mb-6">
      <div className="flex items-center space-x-6">
        <button className="text-[#1c1c1c] font-semibold text-[14px]" style={{ fontFamily: 'Inter', fontWeight: 600 }}>
          Total Users
        </button>
        <button className="text-[rgba(28,28,28,0.4)] font-normal text-[14px] hover:text-[#1c1c1c]" style={{ fontFamily: 'Inter', fontWeight: 400 }}>
          Total Projects
        </button>
        <button className="text-[rgba(28,28,28,0.4)] font-normal text-[14px] hover:text-[#1c1c1c]" style={{ fontFamily: 'Inter', fontWeight: 400 }}>
          Operating Status
        </button>
        <span className="text-[rgba(28,28,28,0.2)] text-[14px]" style={{ fontFamily: 'Inter', fontWeight: 400 }}>|</span>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-1 py-0.5 rounded-[8px]">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: CHART_CONFIG.colors.thisYear }}></div>
            <span className="text-[12px] text-[#1c1c1c] font-normal" style={{ fontFamily: 'Inter', fontWeight: 400 }}>
              This year
            </span>
          </div>
          <div className="flex items-center space-x-2 px-1 py-0.5 rounded-[8px]">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: CHART_CONFIG.colors.lastYear }}></div>
            <span className="text-[12px] text-[#1c1c1c] font-normal" style={{ fontFamily: 'Inter', fontWeight: 400 }}>
              Last year
            </span>
          </div>
        </div>
      </div>
    </div>

    <div className={`h-[${CHART_CONFIG.dimensions.height}px] w-full`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={CHART_DATA}
          margin={CHART_CONFIG.margins}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(28,28,28,0.1)" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            className="text-[12px] text-[rgba(28,28,28,0.4)]" 
            style={{ fontFamily: 'Inter', fontWeight: 400 }}
            tick={{ fontSize: 12, fill: 'rgba(28,28,28,0.4)' }}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            className="text-[12px] text-[rgba(28,28,28,0.4)]" 
            tickFormatter={(value) => `${value}M`}
            style={{ fontFamily: 'Inter', fontWeight: 400 }}
            tick={{ fontSize: 12, fill: 'rgba(28,28,28,0.4)' }}
            domain={[0, 30]}
            ticks={[0, 10, 20, 30]}
          />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{
              backgroundColor: 'rgba(28,28,28,0.8)',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              fontSize: '12px',
              fontFamily: 'Inter',
              backdropFilter: 'blur(20px)',
              padding: '8px'
            }}
            formatter={(value, name) => [value, name]}
          />
          <Line 
            type="monotone" 
            dataKey="This year" 
            stroke={CHART_CONFIG.colors.thisYear} 
            strokeWidth={2} 
            dot={{ r: 6, fill: CHART_CONFIG.colors.thisYear, stroke: '#ffffff', strokeWidth: 2 }} 
            activeDot={{ r: 8, fill: CHART_CONFIG.colors.thisYear, stroke: '#ffffff', strokeWidth: 2 }} 
          />
          <Line 
            type="monotone" 
            dataKey="Last year" 
            stroke={CHART_CONFIG.colors.lastYear} 
            strokeWidth={2} 
            strokeDasharray="5 5" 
            dot={false} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default ChartComponent;
