import { IField } from '@/interfaces/interface';
import { CreateTemplateRequest, UpdateTemplateRequest, Template } from '@/services/interface/template/template.interface';
import { ITemplate } from '@/interfaces/interface';
import { FileText } from 'lucide-react';

/**
 * Transforms local field structure to API format
 */
export const transformFieldsToApiFormat = (localFields: IField[]) => {
  return localFields.map((field, index) => ({
    key: field.name.toLowerCase().replace(/\s+/g, '_'),
    label: field.name,
    fieldType: (field.type || 'text').toUpperCase(),
    placeholder: `Enter ${field.name.toLowerCase()}`,
    defaultValue: '',
    answer: '',
    helpText: `Please provide ${field.name.toLowerCase()}`,
    order: index + 1,
    width: 'full' as const,
    options: field.options?.map((option, optionIndex) => ({
      label: option,
      value: option.toLowerCase().replace(/\s+/g, '_'),
      order: optionIndex + 1,
      isDefault: optionIndex === 0
    })) || [],
    validations: [
      {
        ruleType: 'REQUIRED',
        value: 'true',
        errorMessage: `${field.name} is required`
      }
    ]
  }));
};

/**
 * Creates a CreateTemplateRequest payload
 */
export const createTemplatePayload = (name: string, fields: IField[]): CreateTemplateRequest => {
  return {
    name,
    description: 'Custom template created from form builder',
    isActive: true,
    version: 1,
    fields: transformFieldsToApiFormat(fields)
  };
};

/**
 * Creates an UpdateTemplateRequest payload
 */
export const updateTemplatePayload = (
  name: string, 
  description: string, 
  fields: IField[]
): UpdateTemplateRequest => {
  return {
    name,
    description,
    isActive: true,
    version: 1,
    fields: transformFieldsToApiFormat(fields)
  };
};

/**
 * Validates template data before API call
 */
export const validateTemplateData = (name: string, fields: IField[]): string[] => {
  const errors: string[] = [];
  
  if (!name.trim()) {
    errors.push('Template name is required');
  }
  
  if (fields.length === 0) {
    errors.push('At least one field is required');
  }
  
  // Check for duplicate field names
  const fieldNames = fields.map(field => field.name.toLowerCase().trim());
  const uniqueFieldNames = new Set(fieldNames);
  if (fieldNames.length !== uniqueFieldNames.size) {
    errors.push('Field names must be unique');
  }
  
  return errors;
};

/**
 * Transforms API template to UI template format
 */
export const transformApiTemplateToUI = (apiTemplate: Template): ITemplate => ({
  id: apiTemplate.id || '',
  name: apiTemplate.name,
  type: 'predefined', // API templates are considered predefined
  description: apiTemplate.description,
  icon: FileText, // Default icon
  bgColor: 'bg-white',
  iconColor: 'text-gray-700',
  fields: apiTemplate.fields?.map(field => ({
    id: field.id || '',
    name: field.label,
    type: (field.fieldType?.toLowerCase() || 'text') as 'text' | 'radio' | 'checkbox' | 'upload' | 'multiselect',
    options: field.options?.map(option => option.label) || []
  })) || []
});

/**
 * Gets the predefined template icon based on index
 */
export const getPredefinedTemplateIcon = (index: number): string => {
  const icons = [
    "/lc.svg",           // LC Confirmation
    "/lcdiscounting.svg", // LC Discounting  
    "/lcconfirmanddiscount.svg" // LC Confirmation & Discounting
  ];
  
  // Cycle through icons if there are more templates than icons
  return icons[index % icons.length];
};