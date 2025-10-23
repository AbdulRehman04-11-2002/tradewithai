export interface Contact {
  id?: string;
  name: string;
  phone: string;
  email: string;
  bankId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Bank {
  id?: string;
  country: string;
  city: string;
  name: string;
  swiftCode: string;
  type: 'CONFIRMING' | 'CURRENT' | 'PREFERRED' | 'ADVISING';
  createdAt?: string;
  updatedAt?: string;
  contacts: Contact[];
}

export interface CreateBankRequest {
  country: string;
  city: string;
  name: string;
  swiftCode: string;
  type: 'CONFIRMING' | 'CURRENT' | 'PREFERRED' | 'ADVISING';
  contacts: {
    name: string;
    phone: string;
    email: string;
  }[];
}

export interface CreateBankResponse extends Bank {}

export interface GetBanksResponse extends Array<Bank> {}

export interface UpdateBankRequest {
  country?: string;
  city?: string;
  name?: string;
  swiftCode?: string;
  type?: 'CONFIRMING' | 'CURRENT' | 'PREFERRED' | 'ADVISING';
  contacts?: {
    id?: string;
    name: string;
    phone: string;
    email: string;
  }[];
}

export interface UpdateBankResponse extends Bank {}

export interface DeleteBankResponse {
  message: string;
  success: boolean;
}

export interface AddContactsRequest {
  contacts: {
    name: string;
    phone: string;
    email: string;
  }[];
}

export interface AddContactsResponse extends Bank {}