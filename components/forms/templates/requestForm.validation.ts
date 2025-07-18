import * as yup from 'yup';

export const requestFormSchema = yup.object().shape({
  bank1Country: yup.string().required('Country is required'),
  bank1City: yup.string().required('City is required'),
  bank1Name: yup.string().required('Bank Name is required'),
  bank1SwiftCode: yup.string().required('Swift Code is required'),
  
  contact1FirstName: yup.string().required('First Name is required'),
  contact1PhoneNumber: yup.string().required('Phone number is required'),
  contact1Email: yup.string().email('Invalid email format').required('Email is required'),

  contact2FirstName: yup.string().required('First Name is required'),
  contact2PhoneNumber: yup.string().required('Phone number is required'),
  contact2Email: yup.string().email('Invalid email format').required('Email is required'),
});

export type RequestFormValues = yup.InferType<typeof requestFormSchema>;