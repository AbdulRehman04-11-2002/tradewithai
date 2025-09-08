'use client'

import React, { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { LuBold, LuItalic, LuUnderline, LuAlignLeft, LuAlignCenter, LuAlignRight, LuCode, LuPlus } from 'react-icons/lu';
import { EmailTemplate } from '@/interfaces/emailTemplate';

interface EmailTemplateEditorProps {
  template: EmailTemplate | null;
  onUpdateTemplate: (template: EmailTemplate) => void;
  onPreview: () => void;
}

export default function EmailTemplateEditor({
  template,
  onUpdateTemplate,
  onPreview
}: EmailTemplateEditorProps) {
  const [subject, setSubject] = useState(template?.subject || '');
  const [content, setContent] = useState(template?.content || '');
  const contentRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (template) {
      setSubject(template.subject);
      setContent(template.content);
    }
  }, [template]);

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSubject = e.target.value;
    setSubject(newSubject);
    if (template) {
      onUpdateTemplate({
        ...template,
        subject: newSubject
      });
    }
  };

  const handleContentChange = () => {
    if (contentRef.current && template) {
      const newContent = contentRef.current.innerHTML;
      setContent(newContent);
      onUpdateTemplate({
        ...template,
        content: newContent
      });
    }
  };

  const executeCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    handleContentChange();
  };

  const insertButton = () => {
    const buttonHtml = `<div style="text-align: center; margin: 20px 0;"><a href="#" style="background-color: #293fcc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Button Text</a></div>`;
    document.execCommand('insertHTML', false, buttonHtml);
    handleContentChange();
  };

  if (!template) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgba(234,234,239,0.16)]">
        <p className="text-[#666687] text-[16px]">Select a template to edit</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white border-r border-[#e2e2ea] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#e2e2ea] flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[#32324d] font-semibold text-[18px] mb-1">
              {template.name}
            </h3>
            <p className="text-[#606060] text-[14px]">Real time editing</p>
          </div>
          <button
            onClick={onPreview}
            className="bg-[#293fcc] text-white px-4 py-2 rounded-[4px] text-[14px] font-medium hover:bg-[#185abc] transition-colors"
          >
            Create and preview
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-[#f8f8f8] border-b border-[#e2e2ea] p-3 flex-shrink-0">
        <div className="flex items-center gap-1">
          {/* Text Formatting */}
          <div className="flex border border-[#ddd] rounded">
            <button
              onClick={() => executeCommand('bold')}
              className="p-2 hover:bg-gray-200 border-r border-[#ddd]"
              title="Bold"
            >
              <LuBold className="h-4 w-4" />
            </button>
            <button
              onClick={() => executeCommand('italic')}
              className="p-2 hover:bg-gray-200 border-r border-[#ddd]"
              title="Italic"
            >
              <LuItalic className="h-4 w-4" />
            </button>
            <button
              onClick={() => executeCommand('underline')}
              className="p-2 hover:bg-gray-200"
              title="Underline"
            >
              <LuUnderline className="h-4 w-4" />
            </button>
          </div>

          {/* Alignment */}
          <div className="flex border border-[#ddd] rounded ml-2">
            <button
              onClick={() => executeCommand('justifyLeft')}
              className="p-2 hover:bg-gray-200 border-r border-[#ddd]"
              title="Align Left"
            >
              <LuAlignLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => executeCommand('justifyCenter')}
              className="p-2 hover:bg-gray-200 border-r border-[#ddd]"
              title="Align Center"
            >
              <LuAlignCenter className="h-4 w-4" />
            </button>
            <button
              onClick={() => executeCommand('justifyRight')}
              className="p-2 hover:bg-gray-200"
              title="Align Right"
            >
              <LuAlignRight className="h-4 w-4" />
            </button>
          </div>

          {/* Code View */}
          <button
            className="p-2 hover:bg-gray-200 border border-[#ddd] rounded ml-2"
            title="Code View"
          >
            <LuCode className="h-4 w-4" />
          </button>

          {/* Insert Button */}
          <button
            onClick={insertButton}
            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-200 border border-[#ddd] rounded ml-2 text-[12px]"
            title="Insert Button"
          >
            Insert Button
            <LuPlus className="h-3 w-3" />
          </button>

          {/* Variable Insertions */}
          <div className="flex gap-1 ml-4">
            <button
              onClick={() => executeCommand('insertHTML', '[Name]')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              title="Insert Name Variable"
            >
              [Name]
            </button>
            <button
              onClick={() => executeCommand('insertHTML', '[Bank Name]')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              title="Insert Bank Name Variable"
            >
              [Bank Name]
            </button>
            <button
              onClick={() => executeCommand('insertHTML', '[Request Number]')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              title="Insert Request Number Variable"
            >
              [Request Number]
            </button>
          </div>
        </div>
      </div>

      {/* Subject Field */}
      <div className="p-4 border-b border-[#e2e2ea] flex-shrink-0">
        <input
          type="text"
          value={subject}
          onChange={handleSubjectChange}
          placeholder="Subject: Email subject line..."
          className="w-full p-3 border border-[rgba(0,0,0,0.09)] rounded text-[14px] focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
        />
      </div>

      {/* Content Editor */}
      <div className="flex-1 p-4 overflow-y-auto min-h-0">
        <div
          ref={contentRef}
          contentEditable
          dangerouslySetInnerHTML={{ __html: content }}
          onBlur={handleContentChange}
          onInput={handleContentChange}
          className="min-h-[400px] p-4 border border-[rgba(0,0,0,0.14)] rounded focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            lineHeight: '22px'
          }}
        />
      </div>

      {/* Bottom Action */}
      <div className="p-4 border-t border-[#e2e2ea] flex justify-center flex-shrink-0">
        <button
          onClick={onPreview}
          className="bg-[#e2e2ea] text-black px-6 py-2 rounded-[4px] text-[14px] font-medium hover:bg-[#d0d0d0] transition-colors"
        >
          Go to my request
        </button>
      </div>
    </div>
  );
}
