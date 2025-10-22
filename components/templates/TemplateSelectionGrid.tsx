import React from 'react';
import { ITemplate } from '@/interfaces/interface';
import { templates } from '@/data/mockData';
import TemplateCard from '@/components/templates/TemplateCard';
import { getPredefinedTemplateIcon, transformApiTemplateToUI } from '@/utils/templateHelpers';
import { useTemplates } from '@/services/query/template.query';

interface TemplateSelectionGridProps {
  onSelectTemplate: (template: ITemplate) => void;
}

const TemplateSelectionGrid: React.FC<TemplateSelectionGridProps> = ({ onSelectTemplate }) => {
  // Fetch templates from API
  const { data: apiTemplates, isLoading, error } = useTemplates();

  // Keep hardcoded custom and AI templates for now
  const customAndAITemplates = templates.filter(template => template.type === 'custom' || template.type === 'ai');
  
  // Use API templates for predefined templates
  const predefinedTemplates = apiTemplates?.map(transformApiTemplateToUI) || [];

  // Handle loading and error states
  if (isLoading) {
    return (
      <div className="bg-[#f6f6f9] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#293fcc] mx-auto mb-4"></div>
          <p className="text-[#666687]">Loading templates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#f6f6f9] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Failed to load templates</p>
          <p className="text-[#666687]">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      {/* Header Content Section */}
      <header className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.13)] border-solid px-14 py-6">
        <div className="flex flex-col">
          <h1 className="font-['Roboto:Bold',_sans-serif] font-bold text-[32px] leading-[40px] text-[#32324d] mb-0">
            Templates
          </h1>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal text-[16px] leading-[24px] text-[#666687] mt-1">
            Customize your template of your required product
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-14 py-8">
        {/* First Row: Custom and AI Templates */}
        <section className="mb-12">
          <div className="flex gap-[37px] flex-wrap">
            {customAndAITemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onSelectTemplate={onSelectTemplate}
                iconSrc={template.type === 'ai' ? "/generateai.svg" : undefined}
                iconAlt={template.type === 'ai' ? 'AI Generation Icon' : undefined}
                usePlusIcon={template.type === 'custom'}
              />
            ))}
          </div>
        </section>

        {/* Pre-Made Templates Section */}
        <section className="mb-6">
          <h2 className="font-['Roboto:Bold',_sans-serif] font-bold text-[20px] leading-[40px] text-[#32324d] mb-6">
            Pre-Made templates
          </h2>
          
          {predefinedTemplates.length > 0 ? (
            <div className="flex gap-[37px] flex-wrap">
              {predefinedTemplates.map((template, index) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelectTemplate={onSelectTemplate}
                  iconSrc={getPredefinedTemplateIcon(index)}
                  iconAlt={`${template.name} Icon`}
                  usePlusIcon={false}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-[#666687]">No predefined templates available</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default TemplateSelectionGrid;
