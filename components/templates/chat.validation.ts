import * as yup from "yup";

export const chatInputSchema = yup.object().shape({
  message: yup
    .string()
    .min(1, 'Message cannot be empty')
    .max(1000, 'Message must be at most 1000 characters')
    .required('Message is required'),
});

export type ChatInputValues = yup.InferType<typeof chatInputSchema>;
