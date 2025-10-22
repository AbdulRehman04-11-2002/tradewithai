import * as yup from 'yup';

// Custom interface for template form data
export interface TemplateFormData {
  name: string;
  description?: string;
  fields: {
    id: string;
    name: string;
    type: 'text' | 'radio' | 'checkbox' | 'upload' | 'multiselect';
    options?: string[];
  }[];
}

// Field validation schema
const fieldSchema = yup.object().shape({
  id: yup.string().required(),
  name: yup
    .string()
    .min(1, 'Field name is required')
    .max(100, 'Field name must be at most 100 characters')
    .required('Field name is required'),
  type: yup
    .string()
    .oneOf(['text', 'radio', 'checkbox', 'upload', 'multiselect'], 'Invalid field type')
    .required('Field type is required'),
  options: yup.array().of(
    yup.string().min(1, 'Option cannot be empty').required()
  ).when('type', {
    is: (type: string) => ['radio', 'checkbox', 'multiselect'].includes(type),
    then: (schema) => schema.min(1, 'At least one option is required for this field type'),
    otherwise: (schema) => schema.optional()
  })
});

// Main template form validation schema
export const templateFormSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Template name must be at least 2 characters')
    .max(100, 'Template name must be at most 100 characters')
    .required('Template name is required'),
  description: yup
    .string()
    .max(500, 'Description must be at most 500 characters')
    .notRequired(),
  fields: yup
    .array()
    .of(fieldSchema)
    .min(1, 'At least one field is required')
    .test('unique-field-names', 'Field names must be unique', function(fields) {
      if (!fields) return true;
      const names = fields.map(field => field.name.toLowerCase().trim());
      const uniqueNames = new Set(names);
      return names.length === uniqueNames.size;
    })
    .required('Fields are required')
});
