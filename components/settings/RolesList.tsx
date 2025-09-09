'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LuPlus, LuPencil, LuTrash2 } from 'react-icons/lu';
import { IRole } from '@/interfaces/interface';

interface RolesListProps {
  roles: IRole[];
  onAddRole: () => void;
  onEditRole: (roleId: string) => void;
  onDeleteRole: (roleId: string) => void;
}

export default function RolesList({ roles, onAddRole, onEditRole, onDeleteRole }: RolesListProps) {
  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      {/* Header */}
      <div className="bg-[#f6f6f9] border-b border-[rgba(0,0,0,0.2)] px-14 py-9">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] font-roboto mb-3">
              Roles
            </h1>
            <p className="text-base text-[#666687] leading-6 font-roboto">
              List of roles
            </p>
          </div>
          <Button 
            onClick={onAddRole}
            className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white px-4 py-2.5 rounded-[4px] flex items-center gap-2"
          >
            <LuPlus className="w-3 h-3" />
            <span className="text-sm font-bold leading-4 font-roboto">
              Add new role
            </span>
          </Button>
        </div>
      </div>

      {/* Table Content */}
      <div className="px-14 py-6">
        <div className="bg-white rounded-lg shadow-sm border border-[#eaeaef]">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-[#eaeaef]">
                <TableHead className="text-[#666687] font-normal text-sm px-6 py-4 font-roboto">
                  NAME
                </TableHead>
                <TableHead className="text-[#666687] font-normal text-sm px-6 py-4 font-roboto">
                  DESCRIPTION
                </TableHead>
                <TableHead className="text-[#666687] font-normal text-sm px-6 py-4 font-roboto">
                  USERS
                </TableHead>
                <TableHead className="w-[100px] px-6 py-4"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.map((role) => (
                <TableRow key={role.id} className="border-b border-[#f6f6f9] hover:bg-[#f9f9fb] transition-colors">
                  <TableCell className="px-6 py-4">
                    <span className="text-[#32324d] font-medium text-sm font-roboto">
                      {role.name}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <span className="text-[#666687] text-sm font-roboto">
                      {role.description}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <span className="text-[#666687] text-sm font-roboto">
                      {role.users} user{role.users !== 1 ? 's' : ''}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEditRole(role.id)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title="Edit role"
                      >
                        <LuPencil className="w-4 h-4 text-[#666687]" />
                      </button>
                      <button
                        onClick={() => onDeleteRole(role.id)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title="Delete role"
                      >
                        <LuTrash2 className="w-4 h-4 text-[#666687]" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {/* Add new role button at bottom */}
          <div className="px-6 py-4 border-t border-[#f6f6f9]">
            <button 
              onClick={onAddRole}
              className="flex items-center gap-2 text-[#293fcc] hover:text-[#293fcc]/80 transition-colors"
            >
              <LuPlus className="w-4 h-4" />
              <span className="text-sm font-medium font-roboto">
                Add new role
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
