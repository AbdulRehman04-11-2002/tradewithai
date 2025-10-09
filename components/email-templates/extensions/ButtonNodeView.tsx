import React from 'react';
import { NodeViewWrapper, ReactNodeViewProps } from '@tiptap/react';
import { ButtonConfig } from '@/services/interface/email-template/email-template.interface';

export const ButtonNodeView: React.FC<ReactNodeViewProps> = ({
  node,
  updateAttributes,
  deleteNode,
  selected,
}) => {
  const attrs = node.attrs as ButtonConfig;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Emit custom event for button editing
    const event = new CustomEvent('editButton', {
      detail: { attrs, updateAttributes, deleteNode }
    });
    window.dispatchEvent(event);
  };

  return (
    <NodeViewWrapper
      as="div"
      style={{
        textAlign: attrs.alignment,
        margin: '10px 0',
        position: 'relative',
      }}
    >
      <div
        onClick={handleClick}
        style={{
          display: 'inline-block',
          padding: `${attrs.paddingVertical}px ${attrs.paddingHorizontal}px`,
          backgroundColor: attrs.bgColor,
          color: attrs.textColor,
          textDecoration: 'none',
          borderRadius: `${attrs.borderRadius}px`,
          fontFamily: 'Roboto, sans-serif',
          fontSize: `${attrs.fontSize}px`,
          fontWeight: 500,
          cursor: 'pointer',
          boxSizing: 'border-box',
          border: selected ? '2px solid #293fcc' : 'none',
          outline: 'none',
          margin: 0,
          lineHeight: 1,
          textAlign: 'center',
          minWidth: '120px',
          transition: 'border 0.2s ease',
        }}
      >
        {attrs.text}
      </div>
    </NodeViewWrapper>
  );
};
