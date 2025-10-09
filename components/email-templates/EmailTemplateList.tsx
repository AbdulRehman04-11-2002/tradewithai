'use client'

import React from 'react';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';
import { Pencil, ChevronDown, Trash2 } from 'lucide-react';
import { useDeleteEmailTemplate } from '@/services/mutation/email-template.mutation';
import { formatDate } from '@/utils/helper';

interface EmailTemplateListProps {
  templates: EmailTemplate[];
  selectedTemplate: EmailTemplate | null;
  onSelectTemplate: (template: EmailTemplate) => void;
  onEditTemplate: (template: EmailTemplate) => void;
  onCreateTemplate?: () => void;
  onTemplateDeleted?: () => void;
}

export default function EmailTemplateList({
  templates,
  selectedTemplate,
  onSelectTemplate,
  onEditTemplate,
  onCreateTemplate,
  onTemplateDeleted
}: EmailTemplateListProps) {
  
  const deleteTemplateMutation = useDeleteEmailTemplate();

  const handleDeleteTemplate = async (template: EmailTemplate, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteTemplateMutation.mutateAsync(template.id);
    onTemplateDeleted?.();
  };
  
  return (
    <div className="w-[343px] h-full bg-[rgba(234,234,239,0.16)] border-r border-[rgba(0,0,0,0.18)] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-[62px] px-[19px] flex items-center justify-between flex-shrink-0 bg-[rgba(41,63,204,0.14)] border-b border-[rgba(0,0,0,0.18)] rounded-tl-[4px]">
        <p className="font-medium text-[16px] leading-[20px] text-[#293fcc]" style={{ fontFamily: 'Roboto, sans-serif' }}>
          Email Templates
        </p>
        
        {onCreateTemplate && (
          <button
            onClick={onCreateTemplate}
            className="bg-[#293fcc] text-white px-[12px] py-[6px] rounded-[4px] text-[12px] font-medium hover:bg-[#1e2fa0] transition-colors flex items-center gap-[4px]"
            style={{ fontFamily: 'Roboto, sans-serif' }}
          >
            Create
            <ChevronDown className="w-[10px] h-[10px]" />
          </button>
        )}
      </div>

      {/* Template List - Scrollable */}
      <div className="flex-1 overflow-y-auto relative">
        {templates.map((template) => {
          const isSelected = selectedTemplate?.id === template.id;
          
          return (
            <div
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className={`h-[73px] px-[19px] flex flex-col justify-center cursor-pointer border-b transition-colors relative ${
                isSelected 
                  ? 'bg-[rgba(217,217,217,0.48)] border-[rgba(151,151,151,0.37)]' 
                  : 'border-[rgba(0,0,0,0.06)] hover:bg-[rgba(0,0,0,0.02)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-[16px] leading-[20px] text-[#32324d] mb-[8px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {template.key}
                  </p>
                  <p className="font-normal text-[14px] leading-[20px] text-[#32324d]" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    Last edited: {formatDate(template.updatedAt)}
                  </p>
                </div>
                
                {/* Action buttons */}
                <div className="flex items-center gap-[8px] ml-2 flex-shrink-0">
                  {/* Delete button - always visible */}
                  <button
                    onClick={(e) => handleDeleteTemplate(template, e)}
                    className="p-[4px] hover:bg-red-50 rounded-[4px] transition-colors duration-200"
                    title="Delete template"
                    disabled={deleteTemplateMutation.isPending}
                  >
                    <Trash2 className="w-[12px] h-[12px] text-red-500 hover:text-red-700" />
                  </button>
                  
                  {/* Edit button - only visible when selected */}
                  {isSelected && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditTemplate(template);
                      }}
                      className="p-[4px] hover:bg-gray-100 rounded-[4px] transition-colors duration-200"
                      title="Edit template"
                    >
                      <Pencil className="w-[12px] h-[12px] text-[#32324d]" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Custom Scrollbar */}
        <style jsx>{`
          div::-webkit-scrollbar {
            width: 7px;
          }
          div::-webkit-scrollbar-track {
            background: transparent;
          }
          div::-webkit-scrollbar-thumb {
            background: rgba(96, 96, 96, 0.71);
            border-radius: 6px;
          }
        `}</style>
      </div>
    </div>
  );
}
