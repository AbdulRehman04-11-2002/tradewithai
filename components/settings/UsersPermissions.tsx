'use client';

import React, { useState } from 'react';
import { LuChevronDown, LuChevronUp, LuSettings } from 'react-icons/lu';

interface PermissionRow {
  category: string;
  permissions: {
    create: boolean;
    read: boolean;
    update: boolean;
  };
  hasSelectAll?: boolean;
  hasSettings?: boolean;
}

export default function UsersPermissions() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const [permissions, setPermissions] = useState<PermissionRow[]>([
    {
      category: 'ROLES',
      permissions: { create: false, read: false, update: true },
      hasSelectAll: true,
      hasSettings: true
    },
    {
      category: 'EMAIL TEMPLATE',
      permissions: { create: true, read: true, update: true },
      hasSelectAll: true,
      hasSettings: true
    },
    {
      category: 'MY BANKS',
      permissions: { create: true, read: true, update: true },
      hasSelectAll: true,
      hasSettings: true
    },
    {
      category: 'MY FORMS',
      permissions: { create: true, read: true, update: true },
      hasSelectAll: true,
      hasSettings: true
    },
    {
      category: 'MY REQUESTS',
      permissions: { create: true, read: true, update: true },
      hasSelectAll: true,
      hasSettings: true
    }
  ]);

  const togglePermission = (categoryIndex: number, permissionType: keyof PermissionRow['permissions']) => {
    setPermissions(prev => prev.map((row, index) => 
      index === categoryIndex 
        ? {
            ...row,
            permissions: {
              ...row.permissions,
              [permissionType]: !row.permissions[permissionType]
            }
          }
        : row
    ));
  };

  const toggleSelectAll = (categoryIndex: number) => {
    setPermissions(prev => prev.map((row, index) => {
      if (index === categoryIndex) {
        const hasAllSelected = row.permissions.create && row.permissions.read && row.permissions.update;
        return {
          ...row,
          permissions: {
            create: !hasAllSelected,
            read: !hasAllSelected,
            update: !hasAllSelected
          }
        };
      }
      return row;
    }));
  };

  const isAllSelected = (row: PermissionRow) => {
    return row.permissions.create && row.permissions.read && row.permissions.update;
  };

  return (
    <div className="w-[1031px]">
      {/* Collapsed State */}
      {!isExpanded && (
        <div 
          className="bg-[#f0f0ff] rounded-[4px] h-[88px] p-6 cursor-pointer hover:bg-[#e8e8ff] transition-colors relative"
          onClick={() => setIsExpanded(true)}
        >
          <div className="flex items-center justify-between h-full">
            <div>
              <h3 className="text-[16px] font-medium text-[#293fcc] font-roboto leading-[20px] mb-2">
                Users-permissions
              </h3>
              <p className="text-[14px] text-[#293fcc] font-roboto leading-[20px]">
                Permission settings for the users-permissions plugin
              </p>
            </div>
            <div className="w-6 h-6 flex items-center justify-center">
              <LuChevronDown className="w-3 h-3 text-[#293fcc]" />
            </div>
          </div>
        </div>
      )}

      {/* Expanded State */}
      {isExpanded && (
        <div className="bg-white border border-[#4945ff] rounded-[4px] shadow-sm">
          {/* Header */}
          <div 
            className="bg-[#f0f0ff] rounded-t-[4px] h-[88px] p-6 cursor-pointer hover:bg-[#e8e8ff] transition-colors relative"
            onClick={() => setIsExpanded(false)}
          >
            <div className="flex items-center justify-between h-full">
              <div>
                <h3 className="text-[16px] font-medium text-[#293fcc] font-roboto leading-[20px] mb-2">
                  Users-permissions
                </h3>
                <p className="text-[14px] text-[#293fcc] font-roboto leading-[20px]">
                  Permission settings for the users-permissions plugin
                </p>
              </div>
              <div className="w-6 h-6 flex items-center justify-center">
                <LuChevronUp className="w-3 h-3 text-[#293fcc]" />
              </div>
            </div>
          </div>

          {/* Permissions Content */}
          <div className="p-1">
            {permissions.map((row, index) => (
              <div key={row.category}>
                {/* Section Header with Select All */}
                <div className="flex items-center justify-between h-[52px] px-6">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="font-['Roboto:Bold',_sans-serif] font-bold text-[11px] text-[#666687] leading-[16px] uppercase">
                      {row.category}
                    </div>
                    <div className="flex-1 h-px bg-[#eaeaef]"></div>
                  </div>
                  
                  {row.hasSelectAll && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAllSelected(row)}
                        onChange={() => toggleSelectAll(index)}
                        className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                        style={{
                          accentColor: isAllSelected(row) ? '#4945ff' : undefined
                        }}
                      />
                      <span className="text-[14px] text-[#666687] font-roboto leading-[20px]">
                        Select all
                      </span>
                    </label>
                  )}
                  
                  {!row.hasSelectAll && (
                    <div className="w-5 h-5">
                      <input
                        type="checkbox"
                        checked={isAllSelected(row)}
                        onChange={() => toggleSelectAll(index)}
                        className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                        style={{
                          accentColor: isAllSelected(row) ? '#4945ff' : undefined
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Permission Row */}
                <div className="bg-white h-[52px] flex items-center px-6">
                  {/* Create */}
                  <div className="flex items-center gap-2 w-[275px]">
                    <input
                      type="checkbox"
                      checked={row.permissions.create}
                      onChange={() => togglePermission(index, 'create')}
                      className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                      style={{
                        accentColor: row.permissions.create ? '#4945ff' : undefined
                      }}
                    />
                    <span className="text-[14px] text-[#32324d] font-roboto leading-[20px]">
                      Create
                    </span>
                  </div>

                  {/* Read */}
                  <div className="flex items-center gap-2 w-[275px]">
                    <input
                      type="checkbox"
                      checked={row.permissions.read}
                      onChange={() => togglePermission(index, 'read')}
                      className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                      style={{
                        accentColor: row.permissions.read ? '#4945ff' : undefined
                      }}
                    />
                    <span className="text-[14px] text-[#32324d] font-roboto leading-[20px]">
                      Read
                    </span>
                  </div>

                  {/* Update */}
                  <div className="flex items-center gap-2 w-[275px]">
                    <input
                      type="checkbox"
                      checked={row.permissions.update}
                      onChange={() => togglePermission(index, 'update')}
                      className="w-5 h-5 text-[#4945ff] bg-white border-[#c0c0cf] rounded focus:ring-[#4945ff] focus:ring-2"
                      style={{
                        accentColor: row.permissions.update ? '#4945ff' : undefined
                      }}
                    />
                    <span className="text-[14px] text-[#32324d] font-roboto leading-[20px]">
                      Update
                    </span>
                  </div>

                  {/* Settings Button */}
                  {row.hasSettings && (
                    <div className="flex-1 flex justify-end">
                      <button className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 flex items-center gap-2 hover:bg-gray-50 transition-colors">
                        <LuSettings className="w-2.5 h-2.5 text-[#32324d]" />
                        <span className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                          Settings
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
