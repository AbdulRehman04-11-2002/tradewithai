// Email Template Editor Constants

export const KEYBOARD_SHORTCUTS = {
  'b': 'bold',
  'i': 'italic', 
  'u': 'underline'
} as const;

export const TOOLBAR_BUTTONS = [
  { command: 'bold', label: 'B', title: 'Bold (Ctrl+B)', className: 'font-bold' },
  { command: 'italic', label: 'I', title: 'Italic (Ctrl+I)', className: 'italic' },
  { command: 'underline', label: 'U', title: 'Underline (Ctrl+U)', className: 'underline' },
] as const;

export const ALIGNMENT_BUTTONS = [
  { command: 'justifyLeft', title: 'Align Left' },
  { command: 'justifyCenter', title: 'Align Center' },
  { command: 'justifyRight', title: 'Align Right' },
  { command: 'justifyFull', title: 'Justify' },
] as const;

export const CONTENT_EDITOR_STYLES = {
  fontFamily: 'system-ui, -apple-system, sans-serif',
  lineHeight: '1.6',
  direction: 'ltr',
  textAlign: 'left',
  unicodeBidi: 'embed'
} as const;
