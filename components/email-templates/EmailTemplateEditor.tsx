'use client'

import React, { useState, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import { Color } from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import { EmailTemplate, ButtonConfig } from '@/services/interface/email-template/email-template.interface';
import { colorPresets } from '@/utils/helper';
import { ButtonNode } from './extensions/ButtonNode';
import { 
  Bold, Italic, Underline, AlignLeft, AlignCenter, 
  AlignRight, AlignJustify, Code, Pencil 
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import ButtonCustomizationModal from './ButtonCustomizationModal';

interface EmailTemplateEditorProps {
  template: EmailTemplate | null;
  onSaveAndPreview: (updatedTemplate: EmailTemplate) => void;
  onUpdateKey?: (newKey: string) => void;
}

export default function EmailTemplateEditor({
  template,
  onSaveAndPreview,
  onUpdateKey
}: EmailTemplateEditorProps) {
  const [subject, setSubject] = useState('');
  const [isEditingKey, setIsEditingKey] = useState(false);
  const [editedKey, setEditedKey] = useState('');
  const [isButtonModalOpen, setIsButtonModalOpen] = useState(false);
  const [editingButton, setEditingButton] = useState<ButtonConfig | null>(null);
  const [selectedButtonElement, setSelectedButtonElement] = useState<HTMLElement | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      ButtonNode,
      Link.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            class: {
              default: null,
              parseHTML: element => element.getAttribute('class'),
              renderHTML: attributes => {
                if (!attributes.class) return {};
                return { class: attributes.class };
              },
            },
            style: {
              default: null,
              parseHTML: element => element.getAttribute('style'),
              renderHTML: attributes => {
                if (!attributes.style) return {};
                return { style: attributes.style };
              },
            },
            'data-href': {
              default: null,
              parseHTML: element => element.getAttribute('data-href'),
              renderHTML: attributes => {
                if (!attributes['data-href']) return {};
                return { 'data-href': attributes['data-href'] };
              },
            },
          };
        },
      }).configure({
        openOnClick: false,
      }),
    ],
    content: template?.content || '',
    editorProps: {
      attributes: {
        class: 'max-w-none focus:outline-none min-h-[300px] text-[14px] leading-[22px]',
        style: 'font-family: Poppins, sans-serif;'
      },
    },
    parseOptions: {
      preserveWhitespace: 'full',
    },
    enablePasteRules: true,
    enableInputRules: true,
  });

  // Initialize content when template changes
  useEffect(() => {
    if (template) {
      setSubject(template.subject || '');
      setEditedKey(template.key || '');
      if (editor && template.content) {
        editor.commands.setContent(template.content);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template?.id, editor]);

  const handleSaveAndPreview = () => {
    if (!template || !editor) return;
    
    const htmlContent = editor.getHTML();
    
    onSaveAndPreview({
      ...template,
      key: editedKey,
      subject,
      content: htmlContent
    });
  };

  const handleInsertButton = (buttonConfig: ButtonConfig) => {
    if (!editor) return;

    editor.chain().focus().setButton(buttonConfig).run();
    setIsButtonModalOpen(false);
    setEditingButton(null);
    setSelectedButtonElement(null);
  };



  // Clean event listener for button editing
  useEffect(() => {
    const handleEditButton = (event: CustomEvent) => {
      const { attrs, updateAttributes, deleteNode } = event.detail;
      setEditingButton(attrs);
      setIsButtonModalOpen(true);
    };

    window.addEventListener('editButton', handleEditButton as EventListener);
    return () => {
      window.removeEventListener('editButton', handleEditButton as EventListener);
    };
  }, []);

  const handleEditKey = () => setIsEditingKey(true);

  const handleSaveKey = () => {
    if (editedKey.trim() && onUpdateKey) {
      onUpdateKey(editedKey.trim());
    }
    setIsEditingKey(false);
  };

  const handleCancelEditKey = () => {
    setEditedKey(template?.key || '');
    setIsEditingKey(false);
  };


  if (!template) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgba(234,234,239,0.16)]">
        <p className="text-[#606060] text-[14px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
          Select a template to edit
        </p>
      </div>
    );
  }

  if (!editor) {
    return null;
  }

  return (
    <div className="flex-1 bg-[rgba(234,234,239,0.16)] border-r border-[rgba(0,0,0,0.18)] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-[52px] px-[38px] flex items-center flex-shrink-0 bg-[rgba(234,234,239,0.16)] border-b border-[rgba(0,0,0,0.18)]">
        <div className="flex items-center gap-[16px]">
          {isEditingKey ? (
            <>
              <input
                type="text"
                value={editedKey}
                onChange={(e) => setEditedKey(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveKey();
                  if (e.key === 'Escape') handleCancelEditKey();
                }}
                className="font-semibold text-[18px] leading-[20px] text-[#32324d] bg-white border border-[#293fcc] rounded px-2 py-1 outline-none"
                style={{ fontFamily: 'Roboto, sans-serif' }}
                autoFocus
              />
              <button onClick={handleSaveKey} className="text-green-600 hover:text-green-700 text-[16px]">✓</button>
              <button onClick={handleCancelEditKey} className="text-red-600 hover:text-red-700 text-[16px]">✕</button>
            </>
          ) : (
            <>
              <h1 className="font-semibold text-[18px] leading-[20px] text-[#32324d]" style={{ fontFamily: 'Roboto, sans-serif' }}>
                {template.key}
              </h1>
              <button onClick={handleEditKey}>
                <Pencil className="w-[14px] h-[14px] text-[#32324d]" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="bg-[#f8f8f8] mx-[8px] mt-[7px] flex flex-col">
            {/* Real time editing label */}
            <div className="px-[8px] pt-[8px] pb-[4px]">
              <p className="font-semibold text-[14px] leading-[normal] text-[#606060]" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Real time editing
              </p>
            </div>

            {/* Toolbar - Pixel Perfect */}
            <div className="flex items-center px-[8px] pb-[6px] pt-[2px] gap-[2px]">
              {/* Bold */}
              <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded transition-colors ${
                  editor.isActive('bold') ? 'bg-gray-100' : ''
                }`}
                title="Bold"
              >
                <Bold className="w-[14px] h-[14px]" />
              </button>

              {/* Italic */}
              <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded transition-colors ${
                  editor.isActive('italic') ? 'bg-gray-100' : ''
                }`}
                title="Italic"
              >
                <Italic className="w-[14px] h-[14px]" />
              </button>

              {/* Underline */}
              <button
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded transition-colors ${
                  editor.isActive('strike') ? 'bg-gray-100' : ''
                }`}
                title="Underline"
              >
                <Underline className="w-[14px] h-[14px]" />
              </button>

              {/* Spacer */}
              <div className="w-[4px]" />

              {/* Text Color Popover */}
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="w-[30px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded relative"
                    title="Text Color"
                  >
                    <span className="font-bold text-[12px]">A</span>
                    <svg className="w-[6px] h-[6px] absolute bottom-[2px] right-[2px]" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M5 7L2 4h6l-3 3z" />
                    </svg>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-3">
                  <p className="text-[11px] text-gray-600 mb-2">Text Color</p>
                  <div className="grid grid-cols-6 gap-2 mb-3">
                    {colorPresets.map((color) => (
                      <button
                        key={color}
                        onClick={() => editor.chain().focus().setColor(color).run()}
                        className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <input
                    type="color"
                    onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
                    className="w-full h-8 rounded border border-gray-300 cursor-pointer"
                  />
                </PopoverContent>
              </Popover>

              {/* Background Color Popover */}
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="w-[30px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded relative"
                    title="Background Color"
                    style={{ backgroundColor: '#ffeb3b20' }}
                  >
                    <span className="font-bold text-[12px]">A</span>
                    <svg className="w-[6px] h-[6px] absolute bottom-[2px] right-[2px]" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M5 7L2 4h6l-3 3z" />
                    </svg>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-3">
                  <p className="text-[11px] text-gray-600 mb-2">Background Color</p>
                  <div className="grid grid-cols-6 gap-2 mb-3">
                    {colorPresets.map((color) => (
                      <button
                        key={color}
                        onClick={() => editor.chain().focus().setHighlight({ color }).run()}
                        className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <input
                    type="color"
                    onChange={(e) => editor.chain().focus().setHighlight({ color: e.target.value }).run()}
                    className="w-full h-8 rounded border border-gray-300 cursor-pointer"
                  />
                </PopoverContent>
              </Popover>

              {/* Spacer */}
              <div className="w-[4px]" />

              {/* Align Left */}
              <button
                onClick={() => editor.chain().focus().setTextAlign('left').run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded ${
                  editor.isActive({ textAlign: 'left' }) ? 'bg-gray-100' : ''
                }`}
                title="Align Left"
              >
                <AlignLeft className="w-[14px] h-[14px]" />
              </button>

              {/* Align Center */}
              <button
                onClick={() => editor.chain().focus().setTextAlign('center').run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded ${
                  editor.isActive({ textAlign: 'center' }) ? 'bg-gray-100' : ''
                }`}
                title="Align Center"
              >
                <AlignCenter className="w-[14px] h-[14px]" />
              </button>

              {/* Align Right */}
              <button
                onClick={() => editor.chain().focus().setTextAlign('right').run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded ${
                  editor.isActive({ textAlign: 'right' }) ? 'bg-gray-100' : ''
                }`}
                title="Align Right"
              >
                <AlignRight className="w-[14px] h-[14px]" />
              </button>

              {/* Align Justify */}
              <button
                onClick={() => editor.chain().focus().setTextAlign('justify').run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded ${
                  editor.isActive({ textAlign: 'justify' }) ? 'bg-gray-100' : ''
                }`}
                title="Justify"
              >
                <AlignJustify className="w-[14px] h-[14px]" />
              </button>

              {/* Spacer */}
              <div className="w-[4px]" />

              {/* Code */}
              <button
                onClick={() => editor.chain().focus().toggleCode().run()}
                className={`w-[26px] h-[22px] flex items-center justify-center bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded ${
                  editor.isActive('code') ? 'bg-gray-100' : ''
                }`}
                title="Code"
              >
                <Code className="w-[14px] h-[14px]" />
              </button>

              {/* Spacer */}
              <div className="w-[4px]" />

              {/* Insert Button */}
              <button
                onClick={() => setIsButtonModalOpen(true)}
                className="flex items-center gap-[4px] px-[8px] h-[22px] bg-white hover:bg-gray-50 border border-[rgba(0,0,0,0.1)] rounded"
              >
                <span className="text-[12px]" style={{ fontFamily: 'Roboto, sans-serif' }}>Insert Button</span>
                <span className="text-[12px]">+</span>
              </button>
            </div>

            {/* Subject Line - NO GAP */}
            <div className="px-[20px] py-[14px] bg-[rgba(255,255,255,0.86)] border-b border-[rgba(0,0,0,0.09)]">
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject: New Bid on Request #[Request Number]"
                className="w-full text-[14px] leading-[22px] text-black bg-transparent border-none outline-none placeholder-gray-500"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>

            {/* Content Editor - NO GAP */}
            <div className="px-[20px] py-[14px] bg-[rgba(255,255,255,0.86)] flex-1 email-editor-content relative">
              <EditorContent editor={editor} />
            </div>
          </div>
        </div>

        {/* Create and Preview Button */}
        <div className="h-[78px] flex items-center justify-end px-[38px] flex-shrink-0">
          <button
            onClick={handleSaveAndPreview}
            className="bg-[#293fcc] text-white px-[19px] py-[9px] rounded-[4px] text-[14px] font-medium hover:bg-[#1e2fa0] transition-colors"
            style={{ fontFamily: 'Roboto, sans-serif', lineHeight: '1.2', letterSpacing: '-0.14px' }}
          >
            Create and preview
          </button>
        </div>
      </div>

      {/* Button Customization Modal */}
      <ButtonCustomizationModal
        isOpen={isButtonModalOpen}
        onClose={() => {
          setIsButtonModalOpen(false);
          setEditingButton(null);
          setSelectedButtonElement(null);
        }}
        onInsert={handleInsertButton}
        existingButton={editingButton ?? undefined}
      />

    </div>
  );
}
