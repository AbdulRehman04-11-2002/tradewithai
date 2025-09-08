export interface TableColumn {
  key: string;
  label: string;
  className?: string;
}

export interface BankData {
  id: string;
  corporateName?: string;
  bankName: string;
  country: string;
  city: string;
  swiftCode: string;
  contactPerson?: string;
  contactEmail?: string;
  secondaryEmail?: string;
  pointOfContact?: string;
  pointOfContactEmail?: string;
  createdAt: string;
  updatedAt: string;
  noOfContacts?: number;
}

export const CONFIRMING_BANK_COLUMNS: TableColumn[] = [
  { key: 'corporateName', label: 'Corporate Name' },
  { key: 'country', label: 'Country' },
  { key: 'city', label: 'City' },
  { key: 'bankName', label: 'Bank Name' },
  { key: 'swiftCode', label: 'Swift Code' },
  { key: 'pointOfContact', label: 'Point of\nContact', className: 'leading-[7px]' },
  { key: 'pointOfContactEmail', label: 'Point of\nContact Email', className: 'leading-[7px]' },
  { key: 'secondaryEmail', label: 'Secondary\nEmail', className: 'leading-[7px]' },
  { key: 'actions', label: 'Contact Person' }
];

export const CURRENT_BANK_COLUMNS: TableColumn[] = [
  { key: 'bankName', label: 'Bank Name' },
  { key: 'country', label: 'Country' },
  { key: 'city', label: 'City' },
  { key: 'swiftCode', label: 'Swift Code' },
  { key: 'noOfContacts', label: 'No of Contacts' },
  { key: 'createdAt', label: 'Created At' },
  { key: 'updatedAt', label: 'Updates At' },
  { key: 'actions', label: 'Contact Person' }
];

// Mock data for Confirming Bank tab
export const CONFIRMING_BANK_DATA: BankData[] = [
  {
    id: '1',
    corporateName: 'PSO',
    bankName: 'Askari Bank Limited',
    country: 'Pakistan',
    city: 'Karachi',
    swiftCode: 'ASKARIBANK',
    pointOfContact: 'Ali',
    pointOfContactEmail: 'Ali@gmail.com',
    secondaryEmail: 'Ali2@gmail.com',
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025'
  },
  {
    id: '2',
    corporateName: 'Shell',
    bankName: 'Citi Bank N.A.',
    country: 'Pakistan',
    city: 'Lahore',
    swiftCode: 'ASKARIBANK',
    pointOfContact: 'Yameen',
    pointOfContactEmail: 'Yameen@gmail.com',
    secondaryEmail: 'Yamen2@gmail.com',
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025'
  },
  {
    id: '3',
    corporateName: 'PARCO',
    bankName: 'UNION BANK SH.A.',
    country: 'Pakistan',
    city: 'Islamabad',
    swiftCode: 'ASKARIBANK',
    pointOfContact: 'Raheel',
    pointOfContactEmail: 'Raheel@gmail.com',
    secondaryEmail: 'Raheel2@gmail.com',
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025'
  }
];

// Mock data for Current Bank tab
export const CURRENT_BANK_DATA: BankData[] = [
  {
    id: '1',
    bankName: 'Askari Bank Limited',
    country: 'Pakistan',
    city: 'Karachi',
    swiftCode: 'ASKARIBANK',
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025',
    noOfContacts: 2
  },
  {
    id: '2',
    bankName: 'Citi Bank N.A.',
    country: 'Pakistan',
    city: 'Lahore',
    swiftCode: 'ASKARIBANK',
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025',
    noOfContacts: 1
  },
  {
    id: '3',
    bankName: 'UNION BANK SH.A.',
    country: 'Pakistan',
    city: 'Islamabad',
    swiftCode: 'ASKARIBANK',
    createdAt: '03-06-2025',
    updatedAt: '10-06-2025',
    noOfContacts: 3
  }
];

export type TabType = 'confirming' | 'current';

export const TAB_CONFIG = {
  confirming: {
    label: 'Confirming Bank',
    columns: CONFIRMING_BANK_COLUMNS,
    data: CONFIRMING_BANK_DATA
  },
  current: {
    label: 'Current Bank',
    columns: CURRENT_BANK_COLUMNS,
    data: CURRENT_BANK_DATA
  }
} as const;
