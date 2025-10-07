'use client'

import React from 'react';
import { cn } from '@/lib/utils';
import { LuPlus, LuPencil, LuTrash2 } from 'react-icons/lu';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';

interface EmailTemplateListProps {
  templates: EmailTemplate[];
  selectedTemplate: EmailTemplate | null;
  onSelectTemplate: (template: EmailTemplate) => void;
  onCreateTemplate: () => void;
  onEditTemplate: () => void;
  onDeleteTemplate: (templateId: string) => void;
}

export default function EmailTemplateList({
  templates,
  selectedTemplate,
  onSelectTemplate,
  onCreateTemplate,
  onEditTemplate,
  onDeleteTemplate
}: EmailTemplateListProps) {
  return (
    <div className="w-[343px] h-full bg-[rgba(234,234,239,0.16)] border-r border-[rgba(0,0,0,0.18)] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[rgba(0,0,0,0.18)] flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#293fcc] font-medium text-[16px]">Email Templates</h3>
          <button
            onClick={onCreateTemplate}
            className="bg-[#293fcc] text-white px-4 py-2 rounded-[4px] text-[14px] font-medium hover:bg-[#185abc] transition-colors flex items-center gap-2"
          >
            <LuPlus className="h-3 w-3" />
            Create
          </button>
        </div>
      </div>

      {/* Template List */}
      <div className="flex flex-col flex-1 overflow-y-auto custom-scrollbar"
           style={{
             scrollbarWidth: 'thin',
             scrollbarColor: 'rgba(96,96,96,0.5) transparent'
           }}>
        {templates.map((template, index) => (
          <div
            key={`${template.id}-${index}`}
            onClick={() => onSelectTemplate(template)}
            className={cn(
              "p-4 cursor-pointer border-b border-[rgba(0,0,0,0.06)] transition-colors relative",
              selectedTemplate?.id === template.id 
                ? "bg-[rgba(41,63,204,0.14)] border-[rgba(0,0,0,0.18)]" 
                : "hover:bg-[rgba(217,217,217,0.48)] border-[rgba(151,151,151,0.37)]"
            )}
          >
            {/* Template Subject */}
            <h4 className="text-[#32324d] font-medium text-[16px] leading-[20px] mb-2">
              {template.key}
            </h4>
            
            
            {/* Last Updated */}
            <p className="text-[#32324d] text-[12px] leading-[20px]">
              Last edited: {new Date(template.updatedAt).toLocaleDateString()}
            </p>

            {/* Action Buttons for Selected Template */}
            {selectedTemplate?.id === template.id && (
              <div className="absolute right-4 top-4 flex gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditTemplate();
                  }}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                  title="Edit template"
                >
                  <LuPencil className="w-3 h-3 text-[#293fcc]" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTemplate(template.id);
                  }}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                  title="Delete template"
                >
                  <LuTrash2 className="w-3 h-3 text-red-500" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
