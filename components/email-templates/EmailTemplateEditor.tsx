'use client'

import React, { useState, useRef, useCallback } from 'react';
import { LuPencil, LuCheck, LuX } from 'react-icons/lu';
import { EmailTemplate } from '@/interfaces/emailTemplate';
import ButtonEditor from './ButtonEditor';
import Toolbar from './Toolbar';
import { KEYBOARD_SHORTCUTS, CONTENT_EDITOR_STYLES } from './constants';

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
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(template?.name || '');
  const [isButtonEditorOpen, setIsButtonEditorOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Initialize content when template changes
  React.useEffect(() => {
    if (template && contentRef.current) {
      setTempName(template.name);
      contentRef.current.innerHTML = template.content || '';
    }
  }, [template?.id]);

  // Update template helper
  const updateTemplate = useCallback((updates: Partial<EmailTemplate>) => {
    if (template) {
      onUpdateTemplate({ ...template, ...updates });
    }
  }, [template, onUpdateTemplate]);

  // Handle subject changes
  const handleSubjectChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateTemplate({ subject: e.target.value });
  }, [updateTemplate]);

  // Handle content changes
  const handleContentChange = useCallback(() => {
    if (contentRef.current) {
      updateTemplate({ content: contentRef.current.innerHTML });
    }
  }, [updateTemplate]);

  // Execute formatting commands
  const executeCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    setTimeout(handleContentChange, 0);
  }, [handleContentChange]);

  // Name editing functions
  const handleNameEdit = () => setIsEditingName(true);
  
  const handleNameSave = () => {
    if (tempName.trim()) {
      updateTemplate({ name: tempName.trim() });
    }
    setIsEditingName(false);
  };

  const handleNameCancel = () => {
    setTempName(template?.name || '');
    setIsEditingName(false);
  };

  // Insert button
  const insertButton = useCallback((buttonHtml?: string) => {
    if (buttonHtml) {
      document.execCommand('insertHTML', false, buttonHtml);
      setTimeout(handleContentChange, 0);
    } else {
      setIsButtonEditorOpen(true);
    }
  }, [handleContentChange]);

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      if (KEYBOARD_SHORTCUTS[e.key as keyof typeof KEYBOARD_SHORTCUTS]) {
        e.preventDefault();
        executeCommand(KEYBOARD_SHORTCUTS[e.key as keyof typeof KEYBOARD_SHORTCUTS]);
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
        <Toolbar 
          onExecuteCommand={executeCommand}
          onInsertButton={() => insertButton()}
        />

        {/* Subject Field */}
        <div className="px-6 py-4 border-b border-[#e2e2ea] bg-white flex-shrink-0">
          <input
            type="text"
            value={template.subject}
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
            style={CONTENT_EDITOR_STYLES}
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