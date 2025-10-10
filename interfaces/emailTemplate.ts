export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  lastEdited: string;
  isActive?: boolean;
}

export interface EmailTemplateElement {
  id: string;
  type: 'text' | 'button' | 'image' | 'divider' | 'header' | 'footer';
  content: string;
  styles?: {
    fontSize?: string;
    fontWeight?: string;
    color?: string;
    backgroundColor?: string;
    textAlign?: 'left' | 'center' | 'right';
    padding?: string;
    margin?: string;
    borderRadius?: string;
    href?: string; // for buttons and links
  };
  position?: number;
}

export interface EmailTemplateContent {
  elements: EmailTemplateElement[];
  styles: {
    backgroundColor?: string;
    fontFamily?: string;
    maxWidth?: string;
  };
}

export interface TemplateVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
}

export interface TemplateFormData {
  key: string;
  subject: string;
  content: string;
}