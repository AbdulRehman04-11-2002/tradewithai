'use client'

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LuX, LuBuilding2 } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AddBankModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (bankData: BankFormData) => void;
}

interface BankFormData {
  bankType: 'confirming' | 'current' | 'preferred' | 'advising';
  country: string;
  city: string;
  bankName: string;
  swiftCode: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  countryCode: string;
}

export default function AddBankModal({ isOpen, onClose, onSubmit }: AddBankModalProps) {
  const [formData, setFormData] = useState<BankFormData>({
    bankType: 'confirming',
    country: '',
    city: '',
    bankName: '',
    swiftCode: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    countryCode: 'SA'
  });

  const handleInputChange = (field: keyof BankFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form
    setFormData({
      bankType: 'confirming',
      country: '',
      city: '',
      bankName: '',
      swiftCode: '',
      contactName: '',
      contactPhone: '',
      contactEmail: '',
      countryCode: 'SA'
    });
  };

  const bankTypes = [
    { value: 'confirming', label: 'Confirming Bank' },
    { value: 'current', label: 'Current Bank' },
    { value: 'preferred', label: 'Preferred Bank' },
    { value: 'advising', label: 'Advising Bank' }
  ];

  const countryCodes = [
    { value: 'SA', label: 'SA', code: '+966' },
    { value: 'AE', label: 'AE', code: '+971' },
    { value: 'US', label: 'US', code: '+1' },
    { value: 'UK', label: 'UK', code: '+44' },
    { value: 'IN', label: 'IN', code: '+91' },
    { value: 'PK', label: 'PK', code: '+92' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-[715px]! max-h-[85vh] p-0 bg-white rounded-2xl shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)] my-8 overflow-y-auto"
        showCloseButton={false}
      >
        {/* Header */}
        <DialogHeader className="bg-white p-6 pb-5 border-b">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="w-12 h-12 bg-white rounded-[10px] border border-[#e9eaeb] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)] flex items-center justify-center">
                <LuBuilding2 className="w-6 h-6 text-[#414651]" />
              </div>
              {/* Title */}
              <DialogTitle className="text-[#181d27] text-[26px] font-semibold leading-7">
                Add Bank
              </DialogTitle>
            </div>
            {/* Close Button */}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onClose}
              className="h-10 w-10 rounded-lg hover:bg-gray-100 -mt-1 -mr-1"
            >
              <LuX className="h-6 w-6 text-[#717680]" />
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 pt-5">
          {/* Choose Bank Type Section */}
          <div className="mb-8">
            <h3 className="text-[20px] font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px] leading-tight mb-4">
              Choose Bank Type
            </h3>
            
            {/* Radio Button Group */}
            <div className="flex gap-6 mb-6">
              {bankTypes.map((type) => (
                <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="bankType"
                    value={type.value}
                    checked={formData.bankType === type.value}
                    onChange={(e) => handleInputChange('bankType', e.target.value as any)}
                    className="w-4 h-4 text-[#4945ff] border-[#d5d7da] focus:ring-[#4945ff] focus:ring-2"
                  />
                  <span className="text-[13px] text-black">
                    {type.label}
                  </span>
                </label>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px bg-[#e9eaeb] mb-8" />
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {/* Country */}
            <div className="space-y-2">
              <Label htmlFor="country" className="text-[#414651] text-[14px] font-medium">
                Country
              </Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                placeholder="Pakistan"
                className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label htmlFor="city" className="text-[#414651] text-[14px] font-medium">
                City
              </Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="Karachi"
                className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              />
            </div>

            {/* Bank Name */}
            <div className="space-y-2">
              <Label htmlFor="bankName" className="text-[#414651] text-[14px] font-medium">
                Bank Name
              </Label>
              <Input
                id="bankName"
                value={formData.bankName}
                onChange={(e) => handleInputChange('bankName', e.target.value)}
                placeholder="Al habib"
                className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              />
            </div>

            {/* Swift Code */}
            <div className="space-y-2">
              <Label htmlFor="swiftCode" className="text-[#414651] text-[14px] font-medium">
                Swift Code
              </Label>
              <Input
                id="swiftCode"
                value={formData.swiftCode}
                onChange={(e) => handleInputChange('swiftCode', e.target.value)}
                placeholder="ALHABIBIB"
                className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              />
            </div>
          </div>

          {/* Add Contact Person Section */}
          <div className="mb-8">
            <h3 className="text-[20px] font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px] leading-tight mb-6">
              Add contact person
            </h3>
            
            <div className="grid grid-cols-2 gap-6 mb-4">
              {/* Contact Name */}
              <div className="space-y-2">
                <Label htmlFor="contactName" className="text-[#414651] text-[14px] font-medium">
                  Name
                </Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => handleInputChange('contactName', e.target.value)}
                  placeholder="Ali"
                  className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                />
              </div>

               {/* Contact Phone */}
               <div className="space-y-2">
                 <Label htmlFor="contactPhone" className="text-[#414651] text-[14px] font-medium">
                   Phone*
                 </Label>
                 <div className="flex bg-white border border-[#d5d7da] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                   <Select
                     value={formData.countryCode}
                     onValueChange={(value) => handleInputChange('countryCode', value)}
                   >
                     <SelectTrigger className="w-auto border-none shadow-none bg-gray-50 rounded-tl-[8px] rounded-bl-[8px] rounded-tr-none rounded-br-none border-r border-r-[#d5d7da] focus:ring-0">
                       <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                       {countryCodes.map((country) => (
                         <SelectItem key={country.value} value={country.value}>
                           <div className="flex items-center gap-2">
                             <span>{country.label}</span>
                             <span className="text-[#666687]">{country.code}</span>
                           </div>
                         </SelectItem>
                       ))}
                     </SelectContent>
                   </Select>
                   <Input
                     id="contactPhone"
                     value={formData.contactPhone}
                     onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                     placeholder={countryCodes.find(c => c.value === formData.countryCode)?.code || '+966'}
                     className="border-none shadow-none rounded-tl-none rounded-bl-none text-[16px] text-[#717680] focus-visible:ring-0 flex-1"
                   />
                 </div>
               </div>
            </div>

            {/* Contact Email */}
            <div className="space-y-2">
              <Label htmlFor="contactEmail" className="text-[#414651] text-[14px] font-medium">
                Email
              </Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                placeholder="Ali@gmailcom"
                className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              className="bg-[#1aa053] hover:bg-[#1aa053]/90 text-white font-semibold text-[16px] px-8 py-4 h-[57px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
            >
              Add
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
