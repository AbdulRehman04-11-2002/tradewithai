'use client'

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LuX, LuBuilding2 } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

interface FormData {
  name: string;
  phone: string;
  email: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

interface AddContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}

export default function AddContactModal({ isOpen, onClose, onSubmit }: AddContactModalProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Phone validation
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!isValidPhoneNumber(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({ name: '', phone: '', email: '' });
      setErrors({});
      onClose();
    }
  };

  const handleClose = () => {
    setFormData({ name: '', phone: '', email: '' });
    setErrors({});
    onClose();
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent 
        className="max-w-[715px]! p-0 bg-white rounded-2xl shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)]"
        showCloseButton={false}
      >
        {/* Header */}
        <DialogHeader className="bg-white p-6 pb-5 border-b rounded-2xl">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="w-12 h-12 bg-white rounded-[10px] border border-[#e9eaeb] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)] flex items-center justify-center">
                <LuBuilding2 className="w-6 h-6 text-[#414651]" />
              </div>
              {/* Title */}
              <DialogTitle className="text-[#181d27] text-[26px] font-semibold leading-7">
                Add Contact
              </DialogTitle>
            </div>
            {/* Close Button */}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleClose}
              className="h-10 w-10 rounded-lg hover:bg-gray-100 -mt-1 -mr-1"
            >
              <LuX className="h-6 w-6 text-[#717680]" />
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="p-8">
          {/* Section Title */}
          <h3 className="text-xl font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px] leading-tight mb-8">
            Add contact person
          </h3>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name and Phone Row */}
            <div className="grid grid-cols-2 gap-8">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="text-[#414651] text-sm font-medium leading-5">
                  Name
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ali"
                  className={`h-12 px-4 py-3 border rounded-lg shadow-sm ${
                    errors.name ? 'border-red-500' : 'border-[#d5d7da]'
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs">{errors.name}</p>
                )}
              </div>

              {/* Phone Field */}
              <div className="space-y-1.5">
                <label className="text-[#414651] text-sm font-medium leading-5">
                  Phone*
                </label>
                <div className={`phone-input-container ${errors.phone ? 'error' : ''}`}>
                  <PhoneInput
                    value={formData.phone}
                    onChange={(value) => handleInputChange('phone', value || '')}
                    defaultCountry="SA"
                    placeholder="+966"
                    className="phone-input"
                    countrySelectProps={{
                      className: "country-select"
                    }}
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-xs">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[#414651] text-sm font-medium leading-5">
                Email
              </label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Ali@gmail.com"
                className={`h-12 px-4 py-3 border rounded-lg shadow-sm ${
                  errors.email ? 'border-red-500' : 'border-[#d5d7da]'
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-6">
              <Button
                type="submit"
                className="bg-[#1aa053] hover:bg-[#18a04f] text-white font-semibold px-10 py-4 h-[57px] rounded-lg shadow-sm min-w-[131px]"
              >
                Add
              </Button>
            </div>
          </form>
        </div>

        {/* Custom Styles for Phone Input */}
        
      </DialogContent>
    </Dialog>
  );
}
