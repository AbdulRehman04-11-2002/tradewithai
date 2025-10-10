import * as yup from "yup";

export const createTemplateSchema = yup.object().shape({
  key: yup
    .string()
    .min(2, 'Template name must be at least 2 characters')
    .max(100, 'Template name must be at most 100 characters')
    .matches(/^[a-zA-Z0-9\s_-]+$/, 'Template name can only contain letters, numbers, spaces, underscores, and hyphens')
    .required('Template name is required'),
  subject: yup
    .string()
    .min(5, 'Email subject must be at least 5 characters')
    .max(200, 'Email subject must be at most 200 characters')
    .required('Email subject is required'),
  content: yup
    .string()
    .max(10000, 'Content must be at most 10,000 characters')
    .default(''),
});
