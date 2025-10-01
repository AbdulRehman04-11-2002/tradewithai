import * as yup from "yup";

export const bankFormSchema = yup.object().shape({
  bankType: yup
    .string()
    .oneOf(['confirming', 'current', 'preferred', 'advising'], 'Please select a valid bank type')
    .required('Bank type is required'),
  country: yup
    .string()
    .min(2, 'Country must be at least 2 characters')
    .required('Country is required'),
  city: yup
    .string()
    .min(2, 'City must be at least 2 characters')
    .required('City is required'),
  bankName: yup
    .string()
    .min(2, 'Bank name must be at least 2 characters')
    .required('Bank name is required'),
  swiftCode: yup
    .string()
    .min(8, 'Swift code must be at least 8 characters')
    .max(11, 'Swift code must be at most 11 characters')
    .matches(/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/, 'Invalid SWIFT code format')
    .required('Swift code is required'),
  contactName: yup
    .string()
    .min(2, 'Contact name must be at least 2 characters')
    .required('Contact name is required'),
  contactPhone: yup
    .string()
    .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format')
    .min(7, 'Phone number must be at least 7 digits')
    .required('Phone number is required'),
  contactEmail: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  countryCode: yup
    .string()
    .required('Country code is required'),
});
