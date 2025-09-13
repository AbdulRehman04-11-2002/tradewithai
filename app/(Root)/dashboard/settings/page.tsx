'use client'

import React, { useState } from 'react';
import { IRole } from '@/interfaces/interface';
import RolesList from '@/components/settings/RolesList';
import EditAdminForm from '@/components/settings/EditAdminForm';
import UsersList from '@/components/settings/UsersList';
import EditUserForm from '@/components/settings/EditUserForm';

const roles: IRole[] = [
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

interface FormData {
  name: string;
  description: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  passwordConfirm: string;
}

type PageState = 'roles' | 'editAdmin' | 'users' | 'editUser';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

export default function RolesAndPermissionPage() {
  const [rolesList] = useState<IRole[]>(roles);
  const [currentPage, setCurrentPage] = useState<PageState>('roles');
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAddNewRole = () => {
    // Add new role logic
    console.log('Add new role');
  };

  const handleEditRole = (roleId: string) => {
    const role = rolesList.find(r => r.id === roleId);
    if (role?.name === 'Admin') {
      setCurrentPage('editAdmin');
    } else if (role?.name === 'User') {
      setCurrentPage('users');
    } else {
      console.log('Edit role:', roleId);
    }
  };

  const handleDeleteRole = (roleId: string) => {
    // Delete role logic
    console.log('Delete role:', roleId);
  };

  const handleBackToRoles = () => {
    setCurrentPage('roles');
  };

  const handleSaveAdmin = (data: FormData) => {
    console.log('Saving admin:', data);
    // Add save logic here
    setCurrentPage('roles');
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setCurrentPage('editUser');
  };

  const handleSaveUser = (data: {
    firstName: string;
    lastName: string;
    email: string;
    username: string;
    password: string;
    passwordConfirm: string;
  }) => {
    console.log('Saving user:', data);
    // Add save logic here
    setCurrentPage('users');
    setEditingUser(null);
  };






  // Render appropriate component based on current page
  if (currentPage === 'editAdmin') {
    return (
      <EditAdminForm
        onBack={handleBackToRoles}
        onSave={handleSaveAdmin}
        initialData={{
          name: 'Author',
          description: 'Authors can manage and publish the content they created',
          firstName: 'Kai',
          lastName: 'Doe',
          email: 'kai@doe.com',
          username: 'kai_doe'
        }}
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