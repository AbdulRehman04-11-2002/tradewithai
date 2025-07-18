import React from 'react';
import { ITemplate } from '@/interfaces/interface';
import { templates } from '@/data/mockData';

interface TemplateSelectionGridProps {
  onSelectTemplate: (template: ITemplate) => void;
}

const TemplateSelectionGrid: React.FC<TemplateSelectionGridProps> = ({ onSelectTemplate }) => {
  
  const customAndAITemplates = templates.filter(template => template.type === 'custom' || template.type === 'ai');
  const predefinedTemplates = templates.filter(template => template.type === 'predefined');

  return (
    <div className="space-y-6">
      {/* First row: Custom and AI templates only */}
      <div className="grid grid-cols-1 sm:grid-cols-2 w-[65%] gap-6">
        {customAndAITemplates.map((template) => (
          <div
            key={template.id}
            className={`p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow duration-200 ${template.bgColor}`}
            onClick={() => onSelectTemplate(template)}
          >
            <div className={`p-3 rounded-lg w-fit mb-4 ${template.bgColor === 'bg-white' ? 'bg-gray-100' : 'bg-blue-100'}`}>
              <template.icon className={`w-8 h-8 ${template.iconColor}`} />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{template.name}</h3>
            <p className="text-sm text-gray-600">{template.description}</p>
          </div>
        ))}
      </div>

      {/* Subsequent rows: Predefined templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[99%]">
        {predefinedTemplates.map((template) => (
          <div
            key={template.id}
            className={`p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow duration-200 ${template.bgColor}`}
            onClick={() => onSelectTemplate(template)}
          >
            <div className={`p-3 rounded-lg w-fit mb-4 ${template.bgColor === 'bg-white' ? 'bg-gray-100' : 'bg-blue-100'}`}>
              <template.icon className={`w-8 h-8 ${template.iconColor}`} />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{template.name}</h3>
            <p className="text-sm text-gray-600">{template.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelectionGrid;
