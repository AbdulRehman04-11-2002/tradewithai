import { Edit, Check } from 'lucide-react';
import React from 'react';

interface WorkflowProps {
  title: string;
  startDate: string;
  endDate: string;
  role: string;
  description: string;
  status: string;
}

const WorkflowStepCard: React.FC<WorkflowProps> =({ title, startDate, endDate, role, description, status }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="flex justify-between items-center mb-2">
      <h3 className="font-semibold text-gray-800">{title}</h3>
      <Edit className="w-4 h-4 text-gray-500 cursor-pointer" />
    </div>
    <div className="text-sm text-gray-500 mb-2">
      <span>Start: {startDate}</span>
      <span className="ml-4">End: {endDate}</span>
    </div>
    <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
      role === 'Initiation' ? 'bg-red-100 text-red-600' :
      role === 'Trader' ? 'bg-orange-100 text-orange-600' :
      role === 'AI Review' ? 'bg-purple-100 text-purple-600' :
      role === 'Compliance' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
    }`}>
      {role}
    </div>
    <p className="text-sm text-gray-600 mt-3">{description}</p>
    {status === 'completed' && (
      <div className="mt-3 flex items-center text-green-500 text-sm font-medium">
        <Check className="w-4 h-4 mr-1" /> Completed
      </div>
    )}
  </div>
);

export default WorkflowStepCard;
