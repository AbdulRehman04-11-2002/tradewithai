'use client'

import React from 'react';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';
import { processedContent } from '@/utils/helper';

interface EmailTemplatePreviewProps {
  template: EmailTemplate | null;
}

export default function EmailTemplatePreview({
  template
}: EmailTemplatePreviewProps) {
  
  if (!template) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgba(234,234,239,0.16)]">
        <p className="text-[#606060] text-[14px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
          Select a template to preview
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[rgba(234,234,239,0.16)] border-r border-[rgba(0,0,0,0.18)] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-[52px] px-[38px] flex items-center flex-shrink-0 bg-[rgba(234,234,239,0.16)] border-b border-[rgba(0,0,0,0.18)]">
        <h1 className="font-semibold text-[18px] leading-[20px] text-[#32324d]" style={{ fontFamily: 'Roboto, sans-serif' }}>
          {template.key}
        </h1>
      </div>

      {/* Preview Container */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-[#f8f8f8] rounded-tl-[4px] rounded-tr-[4px] mx-[8px] mt-[7px] flex flex-col" style={{ minHeight: '460px' }}>
          {/* Subject Line */}
          <div className="px-[20px] py-[18px] bg-[rgba(255,255,255,0.86)] border border-[rgba(0,0,0,0.09)] rounded-tl-[4px] rounded-tr-[4px]">
            <p className="text-[14px] leading-[22px] text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {template.subject}
            </p>
          </div>

          {/* Content Preview */}
          <div className="px-[20px] py-[18px] bg-[rgba(255,255,255,0.86)] border border-[rgba(0,0,0,0.14)] rounded-bl-[2px] rounded-br-[2px] mt-[9px] flex-1">
            <div
              dangerouslySetInnerHTML={{ __html: processedContent(template.content) }}
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                lineHeight: '22px',
                color: '#000000'
              }}
              className="email-content"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

