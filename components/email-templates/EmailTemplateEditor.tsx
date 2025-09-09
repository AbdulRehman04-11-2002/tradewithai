'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { LuAlignLeft, LuAlignCenter, LuAlignRight, LuCode, LuPlus, LuPencil, LuCheck, LuX, LuChevronDown } from 'react-icons/lu';
import { EmailTemplate } from '@/interfaces/emailTemplate';
import ButtonEditor from './ButtonEditor';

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
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(template?.name || '');
  const [isButtonEditorOpen, setIsButtonEditorOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInitialLoadRef = useRef(true);

  // Initialize content only once when template loads
  useEffect(() => {
    if (template && isInitialLoadRef.current) {
      setSubject(template.subject);
      setTempName(template.name);
      
      // Set initial content directly to DOM to avoid re-render issues
      if (contentRef.current) {
        contentRef.current.innerHTML = template.content || '';
      }
      isInitialLoadRef.current = false;
    }
    // Reset flag when template changes
    if (template) {
      isInitialLoadRef.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template?.id]);

  // Handle subject changes
  const handleSubjectChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newSubject = e.target.value;
    setSubject(newSubject);
    if (template) {
      onUpdateTemplate({
        ...template,
        subject: newSubject
      });
    }
  }, [template, onUpdateTemplate]);

  // Handle content changes without losing cursor position
  const handleContentChange = useCallback(() => {
    if (contentRef.current && template) {
      const newContent = contentRef.current.innerHTML;
      onUpdateTemplate({
        ...template,
        content: newContent
      });
    }
  }, [template, onUpdateTemplate]);

  // Name editing functions
  const handleNameEdit = useCallback(() => {
    setIsEditingName(true);
  }, []);

  const handleNameSave = useCallback(() => {
    if (template && tempName.trim()) {
      onUpdateTemplate({
        ...template,
        name: tempName.trim()
      });
    }
    setIsEditingName(false);
  }, [template, tempName, onUpdateTemplate]);

  const handleNameCancel = useCallback(() => {
    setTempName(template?.name || '');
    setIsEditingName(false);
  }, [template?.name]);

  // Execute formatting commands on selected text
  const executeCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    setTimeout(() => {
    handleContentChange();
    }, 0);
  }, [handleContentChange]);

  // Insert button
  const insertButton = useCallback((buttonHtml?: string) => {
    if (buttonHtml) {
    document.execCommand('insertHTML', false, buttonHtml);
      setTimeout(() => {
        handleContentChange();
      }, 0);
    } else {
      setIsButtonEditorOpen(true);
    }
  }, [handleContentChange]);

  // Insert variables
  const insertVariable = useCallback((variable: string) => {
    document.execCommand('insertHTML', false, variable);
    setTimeout(() => {
    handleContentChange();
    }, 0);
  }, [handleContentChange]);

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          executeCommand('bold');
          break;
        case 'i':
          e.preventDefault();
          executeCommand('italic');
          break;
        case 'u':
          e.preventDefault();
          executeCommand('underline');
          break;
      }
    }
  }, [executeCommand]);

  if (!template) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgba(234,234,239,0.16)]">
        <p className="text-[#666687] text-[16px]">Select a template to edit</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-100 flex flex-col h-full p-6">
      {/* Header with Template Name and Edit Icon */}
      <div className="bg-white rounded-lg shadow-sm mb-4 flex-shrink-0">
        <div className="p-6 border-b border-[#e2e2ea]">
          <div className="flex items-center justify-between">
          <div>
              <div className="flex items-center gap-3 mb-2">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="text-[#32324d] font-medium text-[24px] bg-transparent border-b-2 border-[#293fcc] outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleNameSave();
                        if (e.key === 'Escape') handleNameCancel();
                      }}
                      autoFocus
                    />
                    <button onClick={handleNameSave} className="text-green-600 hover:text-green-700">
                      <LuCheck className="h-5 w-5" />
                    </button>
                    <button onClick={handleNameCancel} className="text-red-600 hover:text-red-700">
                      <LuX className="h-5 w-5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <h1 className="text-[24px] font-medium text-[#32324d]">
              {template.name}
                    </h1>
                    <button 
                      onClick={handleNameEdit}
                      className="text-[#666687] hover:text-[#293fcc] transition-colors p-1"
                      title="Edit template name"
                    >
                      <LuPencil className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <p className="text-[#666687] text-[16px]">Real time editing</p>
            </div>
        </div>
      </div>

        {/* Toolbar */}
        <div className="px-6 py-3 border-b border-[#e2e2ea] bg-[#f8f9fa] flex-shrink-0">
        <div className="flex items-center gap-1">
          {/* Bold */}
            <button
              onClick={() => executeCommand('bold')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700 font-bold"
            title="Bold (Ctrl+B)"
            >
            B
            </button>

          {/* Italic */}
            <button
              onClick={() => executeCommand('italic')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700 italic"
            title="Italic (Ctrl+I)"
            >
            I
            </button>

          {/* Underline */}
            <button
              onClick={() => executeCommand('underline')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700 underline"
            title="Underline (Ctrl+U)"
          >
            U
          </button>

          {/* Separator */}
          <div className="w-px h-6 bg-gray-300 mx-1"></div>

          {/* Text Color */}
          <div className="relative">
            <input
              type="color"
              id="textColor"
              className="absolute opacity-0 w-8 h-8 cursor-pointer"
              onChange={(e) => executeCommand('foreColor', e.target.value)}
              title="Text Color"
            />
            <label
              htmlFor="textColor"
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700 relative font-bold cursor-pointer"
            >
              A
              <LuChevronDown className="h-2 w-2 absolute -bottom-0.5 -right-0.5" />
            </label>
          </div>

          {/* Background Color */}
          <div className="relative">
            <input
              type="color"
              id="backgroundColor"
              className="absolute opacity-0 w-8 h-8 cursor-pointer"
              onChange={(e) => executeCommand('hiliteColor', e.target.value)}
              title="Highlight Color"
            />
            <label
              htmlFor="backgroundColor"
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700 relative font-bold cursor-pointer"
              style={{ backgroundColor: 'rgba(255, 255, 0, 0.3)' }}
            >
              A
              <LuChevronDown className="h-2 w-2 absolute -bottom-0.5 -right-0.5" />
            </label>
          </div>

          {/* Separator */}
          <div className="w-px h-6 bg-gray-300 mx-1"></div>

          {/* Align Left */}
            <button
              onClick={() => executeCommand('justifyLeft')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
              title="Align Left"
            >
              <LuAlignLeft className="h-4 w-4" />
            </button>

          {/* Align Center */}
            <button
              onClick={() => executeCommand('justifyCenter')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
              title="Align Center"
            >
              <LuAlignCenter className="h-4 w-4" />
            </button>

          {/* Align Right */}
            <button
              onClick={() => executeCommand('justifyRight')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
              title="Align Right"
            >
              <LuAlignRight className="h-4 w-4" />
            </button>

          {/* Justify */}
          <button
            onClick={() => executeCommand('justifyFull')}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
            title="Justify"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>

          {/* Separator */}
          <div className="w-px h-6 bg-gray-300 mx-1"></div>

          {/* Code View */}
          <button
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
            title="Code View"
          >
            <LuCode className="h-4 w-4" />
          </button>

          {/* Separator */}
          <div className="w-px h-6 bg-gray-300 mx-1"></div>

          {/* Insert Button with Plus */}
          <button
            onClick={() => insertButton()}
            className="flex items-center gap-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded"
          >
            Insert Button
            <LuPlus className="h-4 w-4" />
          </button>
        </div>
        </div>

        {/* Subject Field */}
        <div className="px-6 py-4 border-b border-[#e2e2ea] bg-white flex-shrink-0">
          <input
            type="text"
            value={subject}
            onChange={handleSubjectChange}
            placeholder="Subject: New Bid on Request #[Request Number]"
            className="w-full text-[16px] text-gray-900 placeholder-gray-500 bg-transparent border-none outline-none"
          />
        </div>

        {/* Content Editor */}
        <div className="flex-1 px-6 py-4 bg-white min-h-0">
          <div
            ref={contentRef}
            contentEditable
            onInput={handleContentChange}
            onKeyDown={handleKeyDown}
            className="min-h-full text-[16px] leading-relaxed text-gray-900 focus:outline-none"
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              lineHeight: '1.6',
              direction: 'ltr',
              textAlign: 'left',
              unicodeBidi: 'embed'
            }}
            suppressContentEditableWarning={true}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              document.execCommand('insertText', false, text);
              handleContentChange();
            }}
          />
        </div>

        {/* Bottom Section with Create and Preview Button */}
        <div className="px-6 py-4 border-t border-[#e2e2ea] bg-white flex justify-end flex-shrink-0">
          <button
            onClick={onPreview}
            className="bg-[#4f46e5] text-white px-6 py-3 rounded-lg text-[16px] font-medium hover:bg-[#4338ca] transition-colors"
          >
            Create and preview
          </button>
        </div>
      </div>

      {/* Button Editor Modal */}
      <ButtonEditor
        isOpen={isButtonEditorOpen}
        onClose={() => setIsButtonEditorOpen(false)}
        onInsert={insertButton}
      />
    </div>
  );
}