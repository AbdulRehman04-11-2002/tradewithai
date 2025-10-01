import * as yup from "yup";
import { isValidPhoneNumber } from 'react-phone-number-input';

export const contactFormSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters')
    .required('Name is required'),
  phone: yup
    .string()
    .test('is-valid-phone', 'Invalid phone number format', (value) => {
      if (!value) return false;
      return isValidPhoneNumber(value);
    })
    .required('Phone number is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
});
