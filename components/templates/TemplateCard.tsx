import React from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { ITemplate } from '@/interfaces/interface';

// Reusable Template Card Component
interface TemplateCardProps {
  template: ITemplate;
  onSelectTemplate: (template: ITemplate) => void;
  iconSrc?: string;
  iconAlt?: string;
  usePlusIcon?: boolean;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  onSelectTemplate,
  iconSrc,
  iconAlt,
  usePlusIcon = false
}) => {
  const handleClick = () => {
    onSelectTemplate(template);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <article
      className="bg-white border border-[#eaeaef] rounded-[4px] w-[303px] h-[235px] cursor-pointer hover:shadow-lg hover:border-[#293fcc] focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:ring-offset-2 transition-all duration-200 relative group overflow-hidden"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Select ${template.name} template`}
    >
      {/* Card Layout using CSS Grid */}
      <div className="h-full grid grid-rows-[70%_30%]">
        {/* Upper Section - Icon Area with Grayish Background */}
        <div className="bg-gray-200 group-hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center relative border-b border-[#eaeaef]">
          <div className="group-hover:scale-110 transition-transform duration-200">
            {usePlusIcon ? (
              <Plus className="w-[51px] h-[51px] text-gray-600" />
            ) : (
              <Image
                src={iconSrc!}
                alt={iconAlt!}
                width={51}
                height={51}
                className="w-[51px] h-[51px]"
              />
            )}
          </div>
        </div>
        
        {/* Lower Section - Text Area with Whitish Background */}
        <div className="bg-[#f6f6f9] group-hover:bg-gray-50 transition-colors duration-200 px-4 py-3 flex flex-col justify-center">
          <h3 className="font-['Roboto:SemiBold',_sans-serif] font-semibold text-[14px] leading-[20px] text-[#4a4a6a] mb-1 break-words group-hover:text-[#293fcc] transition-colors duration-200">
            {template.name}
          </h3>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#8e8ea9] break-words">
            {template.description}
          </p>
        </div>
      </div>
    </article>
  );
};

export default TemplateCard;
