'use client'

import React from 'react';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';

interface EmailTemplatePreviewProps {
  template: EmailTemplate | null;
  isVisible?: boolean;
}

export default function EmailTemplatePreview({
  template,
  isVisible = true
}: EmailTemplatePreviewProps) {
  if (!template || !isVisible) {
    return (
      <div className="flex-1 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500 text-[16px]">Select a template to preview</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-100 flex flex-col p-6">
      {/* Single unified white container */}
      <div className="bg-white rounded-lg shadow-sm flex-1 flex flex-col overflow-hidden">
        {/* Preview Header - part of the white container */}
        <div className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <h3 className="text-[18px] font-medium text-gray-800">
            {template.subject} (Preview)
          </h3>
        </div>

        {/* Email Content - seamlessly connected */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div 
            dangerouslySetInnerHTML={{ __html: template.content }}
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#111827'
            }}
          />
        </div>
      </div>
    </div>
  );
}