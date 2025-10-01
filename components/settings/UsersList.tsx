'use client';

import React, { useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuFilter, LuMenu, LuPencil, LuTrash2 } from 'react-icons/lu';
import { SettingsUser } from '@/interfaces/interface';

interface UsersListProps {
  onBack: () => void;
  onEditUser: (user: SettingsUser) => void;
}

export default function UsersList({ onBack, onEditUser }: UsersListProps) {
  const [users] = useState<SettingsUser[]>([
    {
      id: '1',
      name: 'Kai Doe',
      username: 'KaiDoe',
      email: 'Kai@doe.com',
      role: 'User',
      status: 'Active',
      password: 'password123',
      accessToken: 'token123'
    },
    {
      id: '2',
      name: 'John Doe',
      username: '-',
      email: 'John@doe.com',
      role: 'User',
      status: 'Inactive',
      password: 'password123',
      accessToken: 'token123'
    },
    {
      id: '3',
      name: 'Jane Doe',
      username: 'J4ne',
      email: 'Jane@doe.com',
      role: 'User',
      status: 'Active',
      password: 'password123',
      accessToken: 'token123'
    }
  ]);

  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    setSelectedUsers(prev => 
      prev.length === users.length 
        ? [] 
        : users.map(user => user.id)
    );
  };

  const isAllSelected = selectedUsers.length === users.length;
  const isIndeterminate = selectedUsers.length > 0 && selectedUsers.length < users.length;

  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      {/* Header */}
      <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.14)] px-14 py-6">
        <div className="flex items-center justify-between">
          
            <div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#4945ff] hover:text-[#4945ff]/80 transition-colors mb-2"
            >
              <LuChevronLeft className="w-2.5 h-2.5" />
              <span className="text-[12px] font-bold uppercase font-roboto">BACK</span>
            </button>
              <h1 className="text-[32px] font-bold text-[#32324d] font-roboto leading-[40px]">
                Users
              </h1>
              <p className="text-[16px] text-[#666687] font-roboto leading-[24px] mt-2">
                All the Users who have access to the Treodra admin panel
              </p>
            </div>
          
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-14 py-4">
        <div className="flex items-center gap-2">
          <button className="bg-white border border-[#dcdce4] rounded-[4px] p-2.5 hover:bg-gray-50 transition-colors">
            <LuMenu className="w-3 h-3 text-[#32324d]" />
          </button>
          <button className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 flex items-center gap-2 hover:bg-gray-50 transition-colors">
            <LuFilter className="w-3 h-3 text-[#32324d]" />
            <span className="text-[12px] font-bold text-[#32324d] font-roboto">Filters</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="px-14 pb-6">
        <div className="bg-white rounded-[4px] overflow-hidden">
          {/* Table Header */}
          <div className="bg-white h-14 border-b border-[#f6f6f9]">
            <div className="flex items-center h-full px-4">
              {/* Select All Checkbox */}
              <div className="w-5 h-5 mr-4">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = isIndeterminate;
                  }}
                  onChange={handleSelectAll}
                  className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                />
              </div>

              {/* Column Headers */}
              <div className="flex-1 grid grid-cols-6 gap-4">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-[#666687] uppercase font-roboto">Name</span>
                  <LuChevronLeft className="w-2 h-2 text-[#666687] rotate-90" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-[#666687] uppercase font-roboto">Email address</span>
                  <LuChevronLeft className="w-2 h-2 text-[#666687] rotate-90" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-[#666687] uppercase font-roboto">Username</span>
                  <LuChevronLeft className="w-2 h-2 text-[#666687] rotate-90" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-[#666687] uppercase font-roboto">Roles</span>
                  <LuChevronLeft className="w-2 h-2 text-[#666687] rotate-90" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-[#666687] uppercase font-roboto">Active user</span>
                  <LuChevronLeft className="w-2 h-2 text-[#666687] rotate-90" />
                </div>
                <div className="flex items-center justify-end">
                  <span className="text-[11px] font-bold text-[#666687] uppercase font-roboto">Actions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-[#f6f6f9]">
            {users.map((user) => (
              <div key={user.id} className="h-[52px] flex items-center px-4 hover:bg-gray-50">
                {/* Checkbox */}
                <div className="w-5 h-5 mr-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => handleSelectUser(user.id)}
                    className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                  />
                </div>

                {/* User Data */}
                <div className="flex-1 grid grid-cols-6 gap-4">
                  <div className="flex items-center">
                    <span className="text-[14px] font-semibold text-[#32324d] font-roboto">
                      {user.name}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-[14px] text-[#32324d] font-roboto">
                      {user.email}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-[14px] text-[#32324d] font-roboto">
                      {user.username}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-[14px] text-[#32324d] font-roboto">
                      {user.role}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        user.status === 'Active' ? 'bg-[#328048]' : 'bg-[#d02b20]'
                      }`}></div>
                      <span className="text-[14px] text-[#32324d] font-roboto">
                        {user.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => onEditUser(user)}
                      className="p-2.5 hover:bg-gray-100 rounded transition-colors"
                    >
                      <LuPencil className="w-3 h-3 text-[#32324d]" />
                    </button>
                    <button className="p-2.5 hover:bg-gray-100 rounded transition-colors">
                      <LuTrash2 className="w-3 h-3 text-[#32324d]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-2">
            <div className="bg-white border border-[#eaeaef] rounded-[4px] px-3 py-2.5 flex items-center gap-2.5 shadow-sm">
              <span className="text-[12px] font-bold text-[#32324d] font-roboto">10</span>
              <LuChevronLeft className="w-3 h-3 text-[#32324d] rotate-90" />
            </div>
            <span className="text-[12px] text-[#8e8ea9] font-roboto">Entries per page</span>
          </div>

          <div className="flex items-center gap-0.5">
            <button className="w-8 h-8 bg-white rounded-[4px] flex items-center justify-center shadow-sm disabled:opacity-50" disabled>
              <LuChevronLeft className="w-3 h-3 text-[#32324d]" />
            </button>
            <button className="w-8 h-8 bg-white rounded-[4px] flex items-center justify-center shadow-sm text-[#271fe0]">
              <span className="text-[12px] font-bold font-roboto">1</span>
            </button>
            <button className="w-8 h-8 bg-white rounded-[4px] flex items-center justify-center shadow-sm">
              <LuChevronRight className="w-3 h-3 text-[#32324d]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
