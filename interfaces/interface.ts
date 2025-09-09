import { UserRole } from "./enum";

export { UserRole };

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    accessToken: string;
    refreshToken?: string;
}

export interface ITemplate {
  id: string;
  name: string;
  type: 'predefined' | 'custom' | 'ai';
  description: string;
  icon: React.ElementType;
  bgColor?: string;
  iconColor?: string;
  previewImage?: string;
  fields?: { id: string; name: string }[];
}

export interface IField {
  id: string;
  name: string;
  type: 'text' | 'radio' | 'checkbox' | 'upload' | 'multiselect';
  options?: string[];
}

export interface ITransactionRequest {
  refNo: string;
  requestDate: string;
  requestExpiry: string;
  productType: string;
  lcIssuingBank: string;
  beneficiary: string;
  lcApplicant: string;
  lcAmount: string;
}

export interface IBank {
  id: string;
  bankName: string;
  country: string;
  city: string;
  swiftCode: string;
  noOfContacts: number;
  createdAt: string;
  updatedAt: string;
  contacts?: IBankContact[];
}

export interface IBankContact {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
}

export interface IRole {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions?: string[];
  createdAt?: string;
  updatedAt?: string;
}

