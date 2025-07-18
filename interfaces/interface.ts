import { UserRole } from "./enum";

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
}
