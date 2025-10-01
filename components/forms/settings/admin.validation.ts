import * as yup from "yup";

export const adminFormSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, 'Role name must be at least 2 characters')
    .max(50, 'Role name must be at most 50 characters')
    .required('Role name is required'),
  description: yup
    .string()
    .max(200, 'Description must be at most 200 characters')
    .notRequired(),
  firstName: yup
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters')
    .required('First name is required'),
  lastName: yup
    .string()
    .max(50, 'Last name must be at most 50 characters')
    .notRequired(),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  username: yup
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters')
    .matches(/^[a-zA-Z0-9._-]+$/, 'Username can only contain letters, numbers, dots, underscores, and hyphens')
    .notRequired(),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one lowercase letter, one uppercase letter, and one number'
    )
    .notRequired(),
  passwordConfirm: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .when('password', {
      is: (password: string) => password && password.length > 0,
      then: (schema) => schema.required('Please confirm your password'),
      otherwise: (schema) => schema,
    }),
});
