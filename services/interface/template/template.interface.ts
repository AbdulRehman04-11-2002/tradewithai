export interface FieldOption {
  id?: string;
  label: string;
  value: string;
  order: number;
  isDefault: boolean;
  createdAt?: string;
  updatedAt?: string;
  fieldId?: string;
}

export interface FieldValidation {
  id?: string;
  ruleType: string;
  value: string;
  errorMessage: string;
  createdAt?: string;
  updatedAt?: string;
  fieldId?: string;
}

export interface TemplateField {
  id?: string;
  key: string;
  label: string;
  fieldType: string;
  placeholder?: string;
  defaultValue?: string;
  answer?: string;
  helpText?: string;
  order: number;
  width: string;
  createdAt?: string;
  updatedAt?: string;
  templateId?: string;
  options?: FieldOption[];
  validations?: FieldValidation[];
}

export interface Template {
  id?: string;
  name: string;
  description: string;
  isActive: boolean;
  version: number;
  createdAt?: string;
  updatedAt?: string;
  fields: TemplateField[];
}

export interface CreateTemplateRequest {
  name: string;
  description: string;
  isActive: boolean;
  version: number;
  fields: {
    key: string;
    label: string;
    fieldType: string;
    placeholder?: string;
    defaultValue?: string;
    answer?: string;
    helpText?: string;
    order: number;
    width: string;
    options?: {
      label: string;
      value: string;
      order: number;
      isDefault: boolean;
    }[];
    validations?: {
      ruleType: string;
      value: string;
      errorMessage: string;
    }[];
  }[];
}

export interface CreateTemplateResponse extends Template {}

export interface UpdateTemplateRequest {
  name?: string;
  description?: string;
  isActive?: boolean;
  version?: number;
  fields?: {
    id?: string;
    key?: string;
    label?: string;
    fieldType?: string;
    placeholder?: string;
    defaultValue?: string;
    answer?: string;
    helpText?: string;
    order?: number;
    width?: string;
    options?: {
      id?: string;
      label?: string;
      value?: string;
      order?: number;
      isDefault?: boolean;
    }[];
    validations?: {
      id?: string;
      ruleType?: string;
      value?: string;
      errorMessage?: string;
    }[];
  }[];
}

export interface UpdateTemplateResponse extends Template {}

export interface DeleteTemplateResponse {
  message: string;
  success: boolean;
}

export type TemplateResponse = Template;

export interface TemplateListResponse extends Array<Template> {}

export interface TemplateListParams {
  search?: string;
  isActive?: boolean;
}
