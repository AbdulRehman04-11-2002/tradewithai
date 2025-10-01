import * as yup from "yup";

export const buttonFormSchema = yup.object().shape({
  text: yup
    .string()
    .min(1, 'Button text is required')
    .max(50, 'Button text must be at most 50 characters')
    .required('Button text is required'),
  url: yup
    .string()
    .url('Please enter a valid URL')
    .required('Button URL is required'),
  color: yup
    .string()
    .matches(/^#[0-9A-Fa-f]{6}$/, 'Please enter a valid hex color (e.g., #ffffff)')
    .required('Text color is required'),
  backgroundColor: yup
    .string()
    .matches(/^#[0-9A-Fa-f]{6}$/, 'Please enter a valid hex color (e.g., #293fcc)')
    .required('Background color is required'),
  alignment: yup
    .string()
    .oneOf(['left', 'center', 'right'], 'Invalid alignment option')
    .required('Alignment is required')
});
