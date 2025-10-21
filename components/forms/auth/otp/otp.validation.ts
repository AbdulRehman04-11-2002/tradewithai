import * as yup from 'yup';

export const otpSchema = yup.object({
  otp: yup
    .string()
    .length(5, 'OTP must be exactly 5 digits')
    .matches(/^\d{5}$/, 'OTP must contain only numbers')
    .required('OTP is required'),
});
