import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { ButtonNodeView } from './ButtonNodeView';

export interface ButtonOptions {
  HTMLAttributes: Record<string, string | number | boolean>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    button: {
      setButton: (options: {
        text: string;
        url: string;
        bgColor: string;
        textColor: string;
        fontSize: string;
        paddingVertical: string;
        paddingHorizontal: string;
        borderRadius: string;
        alignment: 'left' | 'center' | 'right';
      }) => ReturnType;
    };
  }
}

export const ButtonNode = Node.create<ButtonOptions>({
  name: 'button',

  group: 'block',

  atom: true,

  addAttributes() {
    return {
      text: {
        default: 'Click Here',
        parseHTML: element => element.getAttribute('data-text'),
        renderHTML: attributes => ({
          'data-text': attributes.text,
        }),
      },
      url: {
        default: '#',
        parseHTML: element => element.getAttribute('data-url'),
        renderHTML: attributes => ({
          'data-url': attributes.url,
        }),
      },
      bgColor: {
        default: '#293fcc',
        parseHTML: element => element.getAttribute('data-bg-color'),
        renderHTML: attributes => ({
          'data-bg-color': attributes.bgColor,
        }),
      },
      textColor: {
        default: '#ffffff',
        parseHTML: element => element.getAttribute('data-text-color'),
        renderHTML: attributes => ({
          'data-text-color': attributes.textColor,
        }),
      },
      fontSize: {
        default: '14',
        parseHTML: element => element.getAttribute('data-font-size'),
        renderHTML: attributes => ({
          'data-font-size': attributes.fontSize,
        }),
      },
      paddingVertical: {
        default: '10',
        parseHTML: element => element.getAttribute('data-padding-vertical'),
        renderHTML: attributes => ({
          'data-padding-vertical': attributes.paddingVertical,
        }),
      },
      paddingHorizontal: {
        default: '24',
        parseHTML: element => element.getAttribute('data-padding-horizontal'),
        renderHTML: attributes => ({
          'data-padding-horizontal': attributes.paddingHorizontal,
        }),
      },
      borderRadius: {
        default: '4',
        parseHTML: element => element.getAttribute('data-border-radius'),
        renderHTML: attributes => ({
          'data-border-radius': attributes.borderRadius,
        }),
      },
      alignment: {
        default: 'center',
        parseHTML: element => element.getAttribute('data-alignment'),
        renderHTML: attributes => ({
          'data-alignment': attributes.alignment,
        }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-button="true"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(
        {
          'data-button': 'true',
          style: `
            display: inline-block;
            padding: ${HTMLAttributes['data-padding-vertical']}px ${HTMLAttributes['data-padding-horizontal']}px;
            background-color: ${HTMLAttributes['data-bg-color']};
            color: ${HTMLAttributes['data-text-color']};
            text-decoration: none;
            border-radius: ${HTMLAttributes['data-border-radius']}px;
            font-family: Roboto, sans-serif;
            font-size: ${HTMLAttributes['data-font-size']}px;
            font-weight: 500;
            cursor: pointer;
            box-sizing: border-box;
            border: none;
            outline: none;
            margin: 0;
            line-height: 1;
            text-align: center;
            min-width: 120px;
          `,
        },
        HTMLAttributes
      ),
      HTMLAttributes['data-text'] || 'Click Here',
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ButtonNodeView);
  },

  addCommands() {
    return {
      setButton:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          });
        },
    };
  },
});
