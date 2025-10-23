import { UserRole } from "./enum";
import { BankData, TableColumn, TabType } from "../utils/bankTableConfig";
import { EmailTemplate } from "./emailTemplate";
import { Bank } from "../services/interface/bank/bank.interface";

export { UserRole };

export interface User {
    id: string;
    email: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    profile: {
        id: string;
        fullName: string;
        role: string;
        isActive: boolean;
        createdAt: string;
        updatedAt: string;
        userId: string;
    };
}

export interface ITemplate {
  id: string;
  name: string;
  type: 'predefined' | 'custom' | 'ai';
  templateType?: 'lc-confirmation' | 'invoice-template' | 'contract-template';
  description: string;
  icon: React.ElementType;
  bgColor?: string;
  iconColor?: string;
  previewImage?: string;
  fields?: IField[];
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

// Bank Form Interfaces
export interface BankFormData {
  bankType: 'confirming' | 'current';
  country: string;
  city: string;
  bankName: string;
  swiftCode: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
}

// Component Props Interfaces
export interface AddBankModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface AddContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (contactData: ContactFormData) => void;
}

export interface ContactDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bankData: BankData | null;
}

// Pagination Interfaces
export interface PaginationArrowProps {
  direction: 'left' | 'right';
  disabled?: boolean;
  onClick?: () => void;
}

export interface EntriesDropdownProps {
  entriesPerPage: number;
  onEntriesChange: (value: number) => void;
}

export interface PaginationControlsProps {
  entriesPerPage: number;
  currentPage: number;
  onEntriesChange: (value: number) => void;
  onPageChange?: (page: number) => void;
}

// Tab Navigation Interfaces
export interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

// Bank Table Interfaces
export interface BankTableProps {
  activeTab: TabType;
  data: BankData[];
  columns: TableColumn[];
  onViewContact: (bank: BankData) => void;
  onEditContact: (bank: BankData) => void;
  onViewBankDetails?: (bank: BankData) => void;
}

// Add Bank Button Interfaces
export interface AddBankButtonProps {
  onBankAdded?: (bankData: any) => void;
}

// Bank Modals Interfaces
export interface BankModalsProps {
  onContactAdded?: (contactData: any, bank: BankData) => void;
  contactDetailsModal: ContactDetailsModalState;
  addContactModal: AddContactModalState;
  bankDetailsModal: BankDetailsModalState;
  closeContactDetailsModal: () => void;
  closeAddContactModal: () => void;
  closeBankDetailsModal: () => void;
}

// Modal State Interfaces
export interface ContactDetailsModalState {
  isOpen: boolean;
  selectedBank: Bank | null;
}

export interface AddContactModalState {
  isOpen: boolean;
  editingBank: BankData | null;
}

export interface BankDetailsModalState {
  isOpen: boolean;
  selectedBank: Bank | null;
}

// Email Template Form Interfaces
export interface EmailTemplateFormData {
  name: string;
  subject: string;
  content?: string;
}

export interface CreateTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTemplate: (template: Omit<EmailTemplate, 'id' | 'lastEdited'>) => void;
  editingTemplate?: EmailTemplate | null;
}

// User Form Interfaces
export interface UserFormData {
  firstName: string;
  lastName?: string;
  email: string;
  username?: string;
  password?: string;
  passwordConfirm?: string;
}

export interface EditUserFormProps {
  user: SettingsUser;
  onBack: () => void;
  onSave: (data: UserFormData) => void;
}

// Admin Form Interfaces
export interface AdminFormData {
  name: string;
  description?: string;
  firstName: string;
  lastName?: string;
  email: string;
  username?: string;
  password?: string;
  passwordConfirm?: string;
}

export interface EditAdminFormProps {
  onBack: () => void;
  onSave: (data: AdminFormData) => void;
  initialData?: Partial<AdminFormData>;
}

// Settings Page Interfaces
export type PageState = 'roles' | 'editAdmin' | 'users' | 'editUser';

export interface SettingsUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  password: string;
  accessToken: string;
}

export interface SettingsFormData {
  name: string;
  description: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  passwordConfirm: string;
}

// Button Editor Form Interfaces
export interface ButtonFormData {
  text: string;
  url: string;
  color: string;
  backgroundColor: string;
  alignment: 'left' | 'center' | 'right';
}

export interface ButtonEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (buttonHtml: string) => void;
  initialData?: Partial<ButtonFormData>;
}

// Template Use Form Interfaces
export interface FormData {
  lcType: string;
  bankName: string;
  country: string;
  city: string;
  phone: string;
  address: string;
  poc: string;
  swiftCode: string;
  dateCreated: string;
  designation: string;
}

