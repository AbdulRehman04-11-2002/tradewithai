import { setCookie } from "cookies-next/client";
import { PageState, SettingsUser, AdminFormData, UserFormData } from '@/interfaces/interface';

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