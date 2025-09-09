'use client';

import React, { useState } from 'react';
import { LuChevronLeft, LuEye, LuEyeOff } from 'react-icons/lu';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  passwordConfirm: string;
}

interface EditUserFormProps {
  user: User;
  onBack: () => void;
  onSave: (data: UserFormData) => void;
}

export default function EditUserForm({ user, onBack, onSave }: EditUserFormProps) {
  const [formData, setFormData] = useState<UserFormData>({
    firstName: user.name.split(' ')[0] || '',
    lastName: user.name.split(' ').slice(1).join(' ') || '',
    email: user.email,
    username: user.username,
    password: '',
    passwordConfirm: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleInputChange = (field: keyof UserFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="bg-[#f6f6f9] min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.18)] px-14 py-6">
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#293fcc] hover:text-[#293fcc]/80 transition-colors mb-2"
            >
              <LuChevronLeft className="w-2.5 h-2.5" />
              <span className="text-[12px] font-bold uppercase font-roboto">BACK</span>
            </button>
            <h1 className="text-[32px] font-bold text-[#32324d] font-roboto leading-[40px]">
              Edit {user.name.split(' ')[0]}
            </h1>
          </div>
          <button
            onClick={handleSave}
            className="bg-[#293fcc] text-white px-4 py-2.5 rounded-[4px] flex items-center gap-2 hover:bg-[#293fcc]/90 transition-colors"
          >
            <span className="text-[14px] font-bold font-roboto">Save</span>
          </button>
        </div>
      </div>

      {/* Main Form Content */}
      <div className="flex-1 p-6 flex justify-center items-start">
        <div className="bg-white rounded-[4px] border-[0.5px] border-[#eaeaef] shadow-[0px_1px_4px_0px_rgba(33,33,52,0.1)] w-[1031px] min-h-[396px] relative p-8">
          {/* Role Info Section */}
          <div className="mb-6">
            <div className="flex justify-end mb-4">
              <div className="bg-[#eaeaef] border border-[#dcdce4] text-[#666687] text-[12px] font-bold px-4 py-2 rounded-[4px] font-roboto">
                4 user with this role
              </div>
            </div>
          </div>

          {/* User Details Section */}
          <div className="mb-6">
            <h3 className="text-[16px] font-medium text-[#32324d] font-roboto mb-6">User details</h3>
            
            {/* First Name and Last Name */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto">
                  First name <span className="text-[#d02b20]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                  placeholder="Enter first name"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto">
                  Last name
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                  placeholder="Enter last name"
                />
              </div>
            </div>

            {/* Email and Username */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto">
                  Email <span className="text-[#d02b20]">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                  placeholder="Enter email"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto">
                  Username
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#666687] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                  placeholder="Enter username"
                />
              </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 pr-10 text-[14px] text-[#32324d] font-roboto w-full focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#666687] hover:text-[#32324d]"
                  >
                    {showPassword ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto">
                  Password confirmation
                </label>
                <div className="relative">
                  <input
                    type={showPasswordConfirm ? 'text' : 'password'}
                    value={formData.passwordConfirm}
                    onChange={(e) => handleInputChange('passwordConfirm', e.target.value)}
                    className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 pr-10 text-[14px] text-[#32324d] font-roboto w-full focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                    placeholder="Confirm password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#666687] hover:text-[#32324d]"
                  >
                    {showPasswordConfirm ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
