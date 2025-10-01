'use client'

import React from 'react';
import { LuAlignLeft, LuAlignCenter, LuAlignRight, LuCode, LuPlus, LuChevronDown } from 'react-icons/lu';
import { TOOLBAR_BUTTONS, ALIGNMENT_BUTTONS } from './constants';

interface ToolbarProps {
  onExecuteCommand: (command: string, value?: string) => void;
  onInsertButton: () => void;
}

export default function Toolbar({ onExecuteCommand, onInsertButton }: ToolbarProps) {
  const alignmentIcons = {
    justifyLeft: LuAlignLeft,
    justifyCenter: LuAlignCenter,
    justifyRight: LuAlignRight,
    justifyFull: () => (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
      </svg>
    )
  };

  const Separator = () => <div className="w-px h-6 bg-gray-300 mx-1" />;

  return (
    <div className="px-6 py-3 border-b border-[#e2e2ea] bg-[#f8f9fa] flex-shrink-0">
      <div className="flex items-center gap-1">
        {/* Text Formatting */}
        {TOOLBAR_BUTTONS.map(({ command, label, title, className }) => (
          <button
            key={command}
            onClick={() => onExecuteCommand(command)}
            className={`w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700 ${className}`}
            title={title}
          >
            {label}
          </button>
        ))}

        <Separator />

        {/* Text Color */}
        <div className="relative">
          <input
            type="color"
            id="textColor"
            className="absolute opacity-0 w-8 h-8 cursor-pointer"
            onChange={(e) => onExecuteCommand('foreColor', e.target.value)}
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
            onChange={(e) => onExecuteCommand('hiliteColor', e.target.value)}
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

        <Separator />

        {/* Alignment */}
        {ALIGNMENT_BUTTONS.map(({ command, title }) => {
          const Icon = alignmentIcons[command as keyof typeof alignmentIcons];
          return (
            <button
              key={command}
              onClick={() => onExecuteCommand(command)}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
              title={title}
            >
              <Icon className="h-4 w-4" />
            </button>
          );
        })}

        <Separator />

        {/* Code View */}
        <button
          className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded text-gray-700"
          title="Code View"
        >
          <LuCode className="h-4 w-4" />
        </button>

        <Separator />

        {/* Insert Button */}
        <button
          onClick={onInsertButton}
          className="flex items-center gap-1 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 rounded"
        >
          Insert Button
          <LuPlus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
