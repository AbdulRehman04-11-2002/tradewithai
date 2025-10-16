import { setCookie, deleteCookie } from "cookies-next/client";
import { PageState, SettingsUser, AdminFormData, UserFormData } from '@/interfaces/interface';
import { ButtonConfig } from '@/services/interface/email-template/email-template.interface';

export const getAccessToken = () => {
  const accessToken = localStorage.getItem("access-token");
  return accessToken;
};

export const setAccessToken = (token: string) => {
  localStorage.setItem("access-token", token);
  setCookie("access-token", token);
};

export const removeAccessToken = () => {
  localStorage.removeItem("access-token");
  deleteCookie("access-token");
};

// Settings Helper Functions
export const settingsHelpers = {
  // Handle role editing logic
  handleEditRole: (roleId: string, rolesList: any[], setCurrentPage: (page: PageState) => void) => {
    const role = rolesList.find(r => r.id === roleId);
    if (role?.name === 'Admin') {
      setCurrentPage('editAdmin');
    } else if (role?.name === 'User') {
      setCurrentPage('users');
    } else {
      console.log('Edit role:', roleId);
    }
  },

  // Handle adding new role
  handleAddNewRole: () => {
    console.log('Add new role');
  },

  // Handle deleting role
  handleDeleteRole: (roleId: string) => {
    console.log('Delete role:', roleId);
  },

  // Handle back to roles navigation
  handleBackToRoles: (setCurrentPage: (page: PageState) => void) => {
    setCurrentPage('roles');
  },

  // Handle saving admin data
  handleSaveAdmin: (data: AdminFormData, setCurrentPage: (page: PageState) => void) => {
    console.log('Saving admin:', data);
    setCurrentPage('roles');
  },

  // Handle editing user
  handleEditUser: (user: SettingsUser, setEditingUser: (user: SettingsUser | null) => void, setCurrentPage: (page: PageState) => void) => {
    setEditingUser(user);
    setCurrentPage('editUser');
  },

  // Handle saving user data
  handleSaveUser: (data: UserFormData, setCurrentPage: (page: PageState) => void, setEditingUser: (user: SettingsUser | null) => void) => {
    console.log('Saving user:', data);
    setCurrentPage('users');
    setEditingUser(null);
  }
};

// Color presets for UI components
export const colorPresets = [
  '#000000', '#ffffff', '#293fcc', '#4945ff', '#dc2626', '#16a34a', 
  '#ea580c', '#9333ea', '#0891b2', '#64748b', '#f59e0b', '#ec4899'
];

// Date formatting helper
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const compareDate = new Date(date);
  compareDate.setHours(0, 0, 0, 0);
  
  if (compareDate.getTime() === today.getTime()) {
    return 'Today';
  }
  
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear().toString().slice(-2);
  return `${day}/${month}/${year}`;
};

// Email content processing helper
export const processedContent = (content: string): string => {
  // Convert data-href to href for preview (actual email format) while preserving all styles
  // This regex captures the entire href attribute and everything after it until the closing >
  return content.replace(
    /href="javascript:void\(0\)"\s+data-href="([^"]*)"([^>]*>)/g,
    'href="$1"$2'
  );
};

// Button functionality moved to TipTap extension - cleaner architecture

/**
 * Extracts a specific CSS property value from a style string
 */
function extractStyleValue(styleString: string, property: string, defaultValue: string): string {
  const regex = new RegExp(`${property}:\\s*([^;!]+)`);
  const match = styleString.match(regex);
  return match ? match[1].trim().replace('!important', '') : defaultValue;
}

/**
 * Determines text alignment from parent element style
 */
function getAlignmentFromStyle(parentStyle: string): 'left' | 'center' | 'right' {
  if (parentStyle.includes('center')) return 'center';
  if (parentStyle.includes('right')) return 'right';
  return 'left';
}