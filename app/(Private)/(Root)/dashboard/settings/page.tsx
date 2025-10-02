'use client'

import React, { useState } from 'react';
import { IRole, PageState, SettingsUser, AdminFormData, UserFormData } from '@/interfaces/interface';
import RolesList from '@/components/settings/RolesList';
import EditAdminForm from '@/components/settings/EditAdminForm';
import UsersList from '@/components/settings/UsersList';
import EditUserForm from '@/components/settings/EditUserForm';
import { DEFAULT_ROLES, DEFAULT_ADMIN_DATA } from '@/utils/constant';
import { settingsHelpers } from '@/utils/helper';

export default function RolesAndPermissionPage() {
  const [rolesList] = useState<IRole[]>(DEFAULT_ROLES);
  const [currentPage, setCurrentPage] = useState<PageState>('roles');
  const [editingUser, setEditingUser] = useState<SettingsUser | null>(null);

  // Use helper functions
  const handleAddNewRole = () => settingsHelpers.handleAddNewRole();
  const handleEditRole = (roleId: string) => settingsHelpers.handleEditRole(roleId, rolesList, setCurrentPage);
  const handleDeleteRole = (roleId: string) => settingsHelpers.handleDeleteRole(roleId);
  const handleBackToRoles = () => settingsHelpers.handleBackToRoles(setCurrentPage);
  const handleSaveAdmin = (data: AdminFormData) => settingsHelpers.handleSaveAdmin(data, setCurrentPage);
  const handleEditUser = (user: SettingsUser) => settingsHelpers.handleEditUser(user, setEditingUser, setCurrentPage);
  const handleSaveUser = (data: UserFormData) => settingsHelpers.handleSaveUser(data, setCurrentPage, setEditingUser);

  // Render appropriate component based on current page
  if (currentPage === 'editAdmin') {
    return (
      <EditAdminForm
        onBack={handleBackToRoles}
        onSave={handleSaveAdmin}
        initialData={DEFAULT_ADMIN_DATA}
      />
    );
  }

  if (currentPage === 'users') {
    return (
      <UsersList
        onBack={handleBackToRoles}
        onEditUser={handleEditUser}
      />
    );
  }

  if (currentPage === 'editUser' && editingUser) {
    return (
      <EditUserForm
        user={editingUser}
        onBack={() => setCurrentPage('users')}
        onSave={handleSaveUser}
      />
    );
  }

  return (
    <RolesList
      roles={rolesList}
      onAddRole={handleAddNewRole}
      onEditRole={handleEditRole}
      onDeleteRole={handleDeleteRole}
    />
  );
}