'use client'

import React, { useState } from 'react';
import { LuMove, LuPalette, LuLink, LuCheck, LuX } from 'react-icons/lu';
import { cn } from '@/lib/utils';

interface ButtonEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (buttonHtml: string) => void;
  initialData?: {
    text: string;
    url: string;
    color: string;
    backgroundColor: string;
    alignment: 'left' | 'center' | 'right';
  };
}

export default function ButtonEditor({ isOpen, onClose, onInsert, initialData }: ButtonEditorProps) {
  const [buttonData, setButtonData] = useState({
    text: initialData?.text || 'Button Text',
    url: initialData?.url || '#',
    color: initialData?.color || '#ffffff',
    backgroundColor: initialData?.backgroundColor || '#293fcc',
    alignment: initialData?.alignment || 'center' as 'left' | 'center' | 'right'
  });

  const handleInsert = () => {
    const buttonHtml = `
      <div style="margin: 20px 0; ${buttonData.alignment === 'left' ? 'text-align: left' : 
                                   buttonData.alignment === 'right' ? 'text-align: right' : 'text-align: center'}">
        <a href="${buttonData.url}" 
           style="background-color: ${buttonData.backgroundColor}; 
                  color: ${buttonData.color}; 
                  padding: 12px 24px; 
                  text-decoration: none; 
                  border-radius: 6px; 
                  display: inline-block; 
                  font-weight: 500;
                  font-size: 14px;
                  font-family: Poppins, sans-serif;
                  border: none;
                  cursor: pointer;
                  transition: opacity 0.2s;"
           onmouseover="this.style.opacity='0.9'"
           onmouseout="this.style.opacity='1'"
           data-editable-button="true">
          ${buttonData.text}
        </a>
      </div>
    `;
    
    onInsert(buttonHtml);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[500px] max-w-[90vw]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-[#32324d]">Insert Button</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <LuX className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Button Text */}
          <div>
            <label className="block text-sm font-medium text-[#32324d] mb-2">
              Button Text
            </label>
            <input
              type="text"
              value={buttonData.text}
              onChange={(e) => setButtonData(prev => ({ ...prev, text: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc]"
              placeholder="Enter button text"
            />
          </div>

          {/* Button URL */}
          <div>
            <label className="block text-sm font-medium text-[#32324d] mb-2">
              <LuLink className="h-4 w-4 inline mr-1" />
              Button URL
            </label>
            <input
              type="url"
              value={buttonData.url}
              onChange={(e) => setButtonData(prev => ({ ...prev, url: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc]"
              placeholder="https://example.com"
            />
          </div>

          {/* Colors */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#32324d] mb-2">
                <LuPalette className="h-4 w-4 inline mr-1" />
                Background Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={buttonData.backgroundColor}
                  onChange={(e) => setButtonData(prev => ({ ...prev, backgroundColor: e.target.value }))}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={buttonData.backgroundColor}
                  onChange={(e) => setButtonData(prev => ({ ...prev, backgroundColor: e.target.value }))}
                  className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc] text-sm"
                  placeholder="#293fcc"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#32324d] mb-2">
                Text Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={buttonData.color}
                  onChange={(e) => setButtonData(prev => ({ ...prev, color: e.target.value }))}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={buttonData.color}
                  onChange={(e) => setButtonData(prev => ({ ...prev, color: e.target.value }))}
                  className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc] text-sm"
                  placeholder="#ffffff"
                />
              </div>
            </div>
          </div>

          {/* Alignment */}
          <div>
            <label className="block text-sm font-medium text-[#32324d] mb-2">
              <LuMove className="h-4 w-4 inline mr-1" />
              Button Position
            </label>
            <div className="flex gap-2">
              {(['left', 'center', 'right'] as const).map((align) => (
                <button
                  key={align}
                  onClick={() => setButtonData(prev => ({ ...prev, alignment: align }))}
                  className={cn(
                    "flex-1 p-2 border rounded-md text-sm font-medium transition-colors",
                    buttonData.alignment === align
                      ? "bg-[#293fcc] text-white border-[#293fcc]"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  )}
                >
                  {align.charAt(0).toUpperCase() + align.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className="block text-sm font-medium text-[#32324d] mb-2">
              Preview
            </label>
            <div 
              className="p-4 border border-gray-200 rounded-md bg-gray-50"
              style={{ textAlign: buttonData.alignment }}
            >
              <a
                href="#"
                style={{
                  backgroundColor: buttonData.backgroundColor,
                  color: buttonData.color,
                  padding: '12px 24px',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  display: 'inline-block',
                  fontWeight: '500',
                  fontSize: '14px',
                  fontFamily: 'Poppins, sans-serif',
                  cursor: 'default'
                }}
                onClick={(e) => e.preventDefault()}
              >
                {buttonData.text}
              </a>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleInsert}
            className="px-4 py-2 bg-[#293fcc] text-white rounded-md hover:bg-[#185abc] transition-colors flex items-center gap-2"
          >
            <LuCheck className="h-4 w-4" />
            Insert Button
          </button>
        </div>
      </div>
    </div>
  );
}
