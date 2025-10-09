import React from 'react';
import { NodeViewWrapper, ReactNodeViewProps } from '@tiptap/react';

export const ButtonNodeView: React.FC<ReactNodeViewProps> = ({
  node,
  updateAttributes,
  deleteNode,
  selected,
}) => {
  const attrs = node.attrs as any;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Emit custom event for button editing
    const event = new CustomEvent('editButton', {
      detail: { attrs, updateAttributes, deleteNode }
    });
    window.dispatchEvent(event);
  };

  const alignmentStyles: Record<string, string> = {
    left: 'text-align: left;',
    center: 'text-align: center;',
    right: 'text-align: right;'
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
