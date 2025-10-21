export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Settings Constants
import { IRole } from '@/interfaces/interface';

export const DEFAULT_ROLES: IRole[] = [
  {
    id: '1',
    name: 'Admin',
    description: 'Authors can manage and publish the content they created',
    users: 1
  },
  {
    id: '2', 
    name: 'User',
    description: 'User can access and manage all features',
    users: 4
  }
];

export const DEFAULT_ADMIN_DATA = {
  name: 'Author',
  description: 'Authors can manage and publish the content they created',
  firstName: 'Kai',
  lastName: 'Doe',
  email: 'kai@doe.com',
  username: 'kai_doe'
} as const;

// Email Template Constants
import { ButtonConfig } from '@/services/interface/email-template/email-template.interface';

export const DEFAULT_BUTTON_CONFIG: ButtonConfig = {
  text: 'Click Here',
  url: '#',
  bgColor: '#293fcc',
  textColor: '#ffffff',
  fontSize: '14',
  paddingVertical: '10',
  paddingHorizontal: '24',
  borderRadius: '4',
  alignment: 'left',
};

// Bank Constants
export const BANK_TYPES = [
  { value: 'confirming', label: 'Confirming Bank' },
  { value: 'current', label: 'Current Bank' },
] as const;

// Onboarding Constants
export const INDUSTRY_OPTIONS = [
  "Technology",
  "Healthcare", 
  "Finance",
  "Education",
  "Manufacturing",
  "Retail",
  "Real Estate",
  "Consulting",
  "Other"
] as const;