import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', 'This year': 12, 'Last year': 8 },
  { name: 'Feb', 'This year': 15, 'Last year': 10 },
  { name: 'Mar', 'This year': 17, 'Last year': 12 },
  { name: 'Apr', 'This year': 14, 'Last year': 10 },
  { name: 'May', 'This year': 18, 'Last year': 15 },
  { name: 'Jun', 'This year': 20, 'Last year': 18 },
  { name: 'Jul', 'This year': 22, 'Last year': 19 },
];

const ChartComponent = () => (
  <div className="bg-white p-4 rounded-lg shadow-sm w-full md:w-3/4 lg:w-[150%]">
    <div className="flex items-center space-x-6 mb-6">
      <button className="text-gray-900 font-medium border-b-2 border-gray-900 ">
        Total Users
      </button>
      <button className="text-gray-500 hover:text-gray-700">
        Total Projects
      </button>
      <button className="text-gray-500 hover:text-gray-700">
        Operating Status
      </button>
    </div>

    <div className="flex items-center space-x-4 mb-6">
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
        <span className="text-sm text-gray-600">This year</span>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
        <span className="text-sm text-gray-600">Last year</span>
      </div>
    </div>

    <div className="h-70 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} className="text-sm text-gray-500" />
          <YAxis axisLine={false} tickLine={false} className="text-sm text-gray-500" tickFormatter={(value) => `${value}M`} />
          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
          <Line type="monotone" dataKey="This year" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="Last year" stroke="#6b7280" strokeWidth={2} strokeDasharray="5 5" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default ChartComponent;
