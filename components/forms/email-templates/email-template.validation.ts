import * as yup from "yup";

export const emailTemplateFormSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Template name must be at least 2 characters')
    .max(100, 'Template name must be at most 100 characters')
    .required('Template name is required'),
  subject: yup
    .string()
    .min(2, 'Email subject must be at least 2 characters')
    .max(200, 'Email subject must be at most 200 characters')
    .required('Email subject is required'),
  content: yup
    .string()
    .max(5000, 'Content must be at most 5000 characters')
    .notRequired(),
});
