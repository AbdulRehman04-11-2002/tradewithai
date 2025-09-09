'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LuArrowLeft, LuSave, LuEye, LuEyeOff } from 'react-icons/lu';
import UsersPermissions from '@/components/settings/UsersPermissions';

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

interface EditAdminFormProps {
  onBack: () => void;
  onSave: (data: FormData) => void;
  initialData?: Partial<FormData>;
}

export default function EditAdminForm({ onBack, onSave, initialData }: EditAdminFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: 'Author',
    description: 'Authors can manage and publish the content they created',
    firstName: 'Kai',
    lastName: 'Doe',
    email: 'kai@doe.com',
    username: 'kai_doe',
    password: '',
    passwordConfirm: '',
    ...initialData
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      {/* Header */}
      <div className="bg-[#f6f6f9] border-b border-[rgba(0,0,0,0.17)] px-14 py-6">
        <div className="flex items-center justify-between max-w-full">
          <div className="flex-1">
            {/* Back Button */}
            <button 
              onClick={onBack}
              className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
            >
              <LuArrowLeft className="w-2.5 h-2.5 text-[#4945ff]" />
              <span className="text-[12px] font-bold text-[#4945ff] uppercase leading-[16px] font-roboto">
                BACK
              </span>
            </button>

            {/* Title and Description */}
            <h1 className="text-[32px] font-semibold text-[#32324d] leading-[40px] font-roboto mb-2">
              Edit Admin
            </h1>
            <p className="text-[16px] text-[#666687] leading-[24px] font-roboto">
              Define the rights given to the role
            </p>
          </div>

          {/* Save Button */}
          <Button 
            onClick={handleSave}
            className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white px-4 py-2.5 rounded-[4px] flex items-center gap-2 shrink-0"
          >
            <LuSave className="w-3 h-3" />
            <span className="text-[14px] font-bold leading-[16px] font-roboto">
              Save
            </span>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-14 py-6">
        <div className="max-w-[1031px]">
          {/* Main Form Container */}
          <div className="bg-white rounded-[4px] border-[0.5px] border-[#eaeaef] shadow-[0px_1px_4px_0px_rgba(26,26,67,0.1)] p-6 mb-4">
            
            {/* Role Info Section */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h3 className="text-[16px] text-[#32324d] font-roboto mb-1">{formData.name}</h3>
                <p className="text-[12px] text-[#666687] font-roboto leading-[16px] mb-3">
                  {formData.description}
                </p>
                <span className="bg-[#eaeaef] border border-[#dcdce4] text-[#666687] text-[12px] font-bold px-4 py-2 rounded-[4px] font-roboto">
                  1 user with this role
                </span>
              </div>
            </div>

            {/* Name and Description Fields */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Name Field */}
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                  Name
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                />
              </div>

              {/* Description Field */}
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-20 resize-none"
                />
              </div>
            </div>

            {/* Admin Details Section */}
            <div>
              <h3 className="text-[16px] font-medium text-[#32324d] font-roboto mb-6 leading-[20px]">
                Admin Details
              </h3>
              
              {/* First Row: First Name and Last Name */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                    First name<span className="text-[#d02b20]">*</span>
                  </label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                    Last name
                  </label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                  />
                </div>
              </div>

              {/* Second Row: Email and Username */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                    Email<span className="text-[#d02b20]">*</span>
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                    Username
                  </label>
                  <Input
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#666687] font-roboto leading-[20px] h-10"
                  />
                </div>
              </div>

              {/* Third Row: Password and Password Confirmation */}
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-[#666687] hover:text-[#32324d]"
                    >
                      {showPassword ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                    Password confirmation
                  </label>
                  <div className="relative">
                    <Input
                      type={showPasswordConfirm ? "text" : "password"}
                      value={formData.passwordConfirm}
                      onChange={(e) => handleInputChange('passwordConfirm', e.target.value)}
                      className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                      className="absolute right-3 top-3 text-[#666687] hover:text-[#32324d]"
                    >
                      {showPasswordConfirm ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Users-permissions Component */}
          <UsersPermissions />
        </div>
      </div>
    </div>
  );
}
