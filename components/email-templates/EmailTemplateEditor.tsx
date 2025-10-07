'use client'

import React, { useState, useRef, useCallback } from 'react';
import { LuPencil, LuCheck, LuX } from 'react-icons/lu';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';
import ButtonEditor from './ButtonEditor';
import Toolbar from './Toolbar';
import { KEYBOARD_SHORTCUTS, CONTENT_EDITOR_STYLES } from './constants';

interface EmailTemplateEditorProps {
  template: EmailTemplate | null;
  onUpdateTemplate: (template: EmailTemplate) => void;
  onPreview: () => void;
  isUpdating?: boolean;
}

export default function EmailTemplateEditor({
  template,
  onUpdateTemplate,
  onPreview,
  isUpdating = false
}: EmailTemplateEditorProps) {
  const [isEditingKey, setIsEditingKey] = useState(false);
  const [tempKey, setTempKey] = useState(template?.key || '');
  const [isButtonEditorOpen, setIsButtonEditorOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Initialize content when template changes
  React.useEffect(() => {
    if (template && contentRef.current) {
      setTempKey(template.key);
      contentRef.current.innerHTML = template.content || '';
    }
  }, [template?.id]);

  // Handle save and preview
  const handleSaveAndPreview = useCallback(() => {
    if (!template) return;
    
    // Get current values from the form
    const currentContent = contentRef.current?.innerHTML || template.content;
    
    // Update the template with all current values
    onUpdateTemplate({
      ...template,
      key: tempKey,
      content: currentContent
    });
    
    // Switch to preview mode
    onPreview();
  }, [template, tempKey, onUpdateTemplate, onPreview]);

  // Execute formatting commands
  const executeCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
  }, []);

  // Key editing functions
  const handleKeyEdit = () => setIsEditingKey(true);
  
  const handleKeySave = () => {
    if (tempKey.trim()) {
      setTempKey(tempKey.trim());
    }
    setIsEditingKey(false);
  };

  const handleKeyCancel = () => {
    setTempKey(template?.key || '');
    setIsEditingKey(false);
  };

  // Insert button
  const insertButton = useCallback((buttonHtml?: string) => {
    if (buttonHtml) {
      document.execCommand('insertHTML', false, buttonHtml);
    } else {
      setIsButtonEditorOpen(true);
    }
  }, []);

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
    <div className="flex-1 bg-gray-100 flex flex-col h-full p-6 min-h-0">
      {/* Header with Template Name and Edit Icon */}
      <div className="bg-white rounded-lg shadow-sm mb-4 flex-shrink-0">
        <div className="p-6 border-b border-[#e2e2ea]">
          <div className="flex items-center justify-between">
          <div>
              <div className="flex items-center gap-3 mb-2">
                {isEditingKey ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempKey}
                      onChange={(e) => setTempKey(e.target.value)}
                      className="text-[#32324d] font-medium text-[24px] bg-transparent border-b-2 border-[#293fcc] outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleKeySave();
                        if (e.key === 'Escape') handleKeyCancel();
                      }}
                      autoFocus
                    />
                    <button onClick={handleKeySave} className="text-green-600 hover:text-green-700">
                      <LuCheck className="h-5 w-5" />
                    </button>
                    <button onClick={handleKeyCancel} className="text-red-600 hover:text-red-700">
                      <LuX className="h-5 w-5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <h1 className="text-[24px] font-medium text-[#32324d]">
                      {template.subject}
                    </h1>
                    <button 
                      onClick={handleKeyEdit}
                      className="text-[#666687] hover:text-[#293fcc] transition-colors p-1"
                      title="Edit template key"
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
      </div>

      {/* Main Editor Container */}
      <div className="bg-white rounded-lg shadow-sm flex flex-col flex-1 min-h-0">
        {/* Toolbar */}
        <Toolbar 
          onExecuteCommand={executeCommand}
          onInsertButton={() => insertButton()}
        />

        {/* Subject Field */}
        <div className="px-6 py-4 border-b border-[#e2e2ea] flex-shrink-0">
          <input
            type="text"
            value={template.subject}
            onChange={(e) => {
              // Update local state only, will be saved on "Save and preview"
              const updatedTemplate = { ...template, subject: e.target.value };
              onUpdateTemplate(updatedTemplate);
            }}
            placeholder="Subject: New Bid on Request #[Request Number]"
            className="w-full text-[16px] text-gray-900 placeholder-gray-500 bg-transparent border-none outline-none"
          />
        </div>

        {/* Content Editor - Scrollable Area */}
        <div className="flex-1 px-6 py-4 overflow-y-auto min-h-0">
          <div
            ref={contentRef}
            contentEditable
            onKeyDown={handleKeyDown}
            className="min-h-[200px] text-[16px] leading-relaxed text-gray-900 focus:outline-none"
            style={CONTENT_EDITOR_STYLES}
            suppressContentEditableWarning={true}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              document.execCommand('insertText', false, text);
            }}
          />
        </div>

        {/* Bottom Section with Save and Preview Button */}
        <div className="px-6 py-4 border-t border-[#e2e2ea] flex justify-end flex-shrink-0">
          <button
            onClick={handleSaveAndPreview}
            disabled={isUpdating}
            className="bg-[#4f46e5] text-white px-6 py-3 rounded-lg text-[16px] font-medium hover:bg-[#4338ca] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUpdating ? 'Saving...' : 'Save and preview'}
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