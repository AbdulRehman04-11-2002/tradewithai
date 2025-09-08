'use client'

import React from 'react';
import { EmailTemplate } from '@/interfaces/emailTemplate';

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
      <div className="flex-1 bg-[rgba(234,234,239,0.16)] border-l border-[rgba(0,0,0,0.18)] flex items-center justify-center">
        <p className="text-[#666687] text-[16px]">Select a template to preview</p>
      </div>
    );
  }

  // Sample data for preview
  const sampleData = {
    name: 'Ahmed',
    bankName: 'Bank Al habib',
    requestNumber: '12131283',
    bidAmount: '$50,000'
  };

  // Replace template variables with sample data
  const processedContent = template.content
    .replace(/\[Name\]/g, sampleData.name)
    .replace(/\[Bank Name\]/g, sampleData.bankName)
    .replace(/\[Request Number\]/g, sampleData.requestNumber)
    .replace(/\[Bid Amount\]/g, sampleData.bidAmount);

  return (
    <div className="flex-1 bg-[rgba(234,234,239,0.16)] border-l border-[rgba(0,0,0,0.18)] flex flex-col">
      {/* Header */}
      <div className="p-4 flex-shrink-0">
        <h3 className="text-[#32324d] font-semibold text-[18px] mb-2">
          {template.name} (Preview)
        </h3>
      </div>

      {/* Scrollable Preview Container */}
      <div className="flex-1 p-4 overflow-y-auto min-h-0">
        {/* Email Preview Container */}
        <div className="bg-white rounded-[4px] border border-[rgba(0,0,0,0.14)] p-6 max-w-[800px] mx-auto">
        {/* Email Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#e2e2ea]">
          <div className="flex items-center gap-3">
            <div className="bg-[#293fcc] w-8 h-8 rounded-[4px] flex items-center justify-center">
              <div className="w-4 h-4 bg-[url('/assets/logo.svg')] bg-contain bg-no-repeat"></div>
            </div>
            <div>
              <h4 className="text-[#32324d] font-bold text-[24px]">Tredora.io</h4>
            </div>
          </div>
        </div>

        {/* Subject */}
        <div className="mb-4">
          <p className="text-[14px] text-black font-semibold">
            Subject: {template.subject.replace(/\[Request Number\]/g, sampleData.requestNumber)}
          </p>
        </div>

        {/* Email Content */}
        <div 
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: processedContent }}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            lineHeight: '22px',
            color: '#333333'
          }}
        />

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-[#d9d9d9]">
          <div className="text-center mb-4">
            <p className="text-[#ababab] text-[10px] leading-[22px]">
              Keep an eye on the platform for updates and take action as needed.
            </p>
          </div>
          
          {/* Social Icons */}
          <div className="flex justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#293fcc] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <div className="w-8 h-8 bg-[#293fcc] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-center">
            <p className="text-black text-[10px]">
              © 2025 Tradero.io . All rights reserved.
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
