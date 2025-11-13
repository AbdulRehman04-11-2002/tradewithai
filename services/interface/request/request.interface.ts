import { Template, TemplateField, FieldOption, FieldValidation } from '../template/template.interface';

export interface Creator {
  id: string;
  email: string;
  username: string;
}

export interface RequestFormTemplate extends Template {
  fields: TemplateField[];
}

export interface Request {
  id: string;
  createdAt: string;
  updatedAt: string;
  creatorId: string;
  formTemplateId: string;
  creator: Creator;
  formTemplate: RequestFormTemplate;
}

export interface CreateRequestRequest {
  creatorId: string;
  formTemplateId: string;
}

export interface CreateRequestResponse extends Request {}

export interface GetRequestsResponse extends Array<Request> {}

