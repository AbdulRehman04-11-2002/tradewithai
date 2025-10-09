export interface EmailTemplate {
  id: string;
  key: string;
  subject: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmailTemplatePayload {
  key: string;
  subject: string;
  content: string;
}

export interface UpdateEmailTemplatePayload {
  key?: string;
  subject?: string;
  content?: string;
}

export type EmailTemplateResponse = EmailTemplate;

export interface EmailTemplateListResponse extends Array<EmailTemplate> {}

export interface EmailTemplateListParams {
  search?: string;
  key?: string;
}

export interface ButtonConfig {
  text: string;
  url: string;
  bgColor: string;
  textColor: string;
  fontSize: string;
  paddingVertical: string;
  paddingHorizontal: string;
  borderRadius: string;
  alignment: 'left' | 'center' | 'right';
}