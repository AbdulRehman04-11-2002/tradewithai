export interface ChatMessage {
  message: string;
}

export interface FormFieldOption {
  label: string;
  value: string;
  order: number;
  isDefault: boolean;
}

export interface FormFieldValidation {
  ruleType: 'REQUIRED' | 'EMAIL' | 'MIN' | 'MAX' | 'PATTERN';
  value?: string;
  errorMessage: string;
}

export interface FormField {
  key: string;
  label: string;
  fieldType: 'TEXT' | 'TEXTAREA' | 'EMAIL' | 'TEL' | 'NUMBER' | 'DATE' | 'SELECT' | 'CHECKBOX' | 'FILE';
  placeholder?: string;
  helpText?: string;
  order: number;
  width: 'full' | 'half' | 'third' | 'quarter';
  options?: FormFieldOption[];
  validations: FormFieldValidation[];
}

export interface ChatResponse {
  analysis: string;
  formTemplateName: string;
  description: string;
  fields: FormField[];
  additionalNotes?: string;
}
