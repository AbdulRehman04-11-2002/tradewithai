'use client'

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LuX, LuBuilding2 } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Bank } from '@/services/interface/bank/bank.interface';

interface BankDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bankData: Bank | null;
}

export default function BankDetailsModal({ isOpen, onClose, bankData }: BankDetailsModalProps) {
  if (!bankData) return null;

  // Use actual contacts from bank data
  const contacts = bankData.contacts || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-[688px]! max-h-[90vh] p-0 bg-white rounded-[16px] shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)] flex flex-col"
        showCloseButton={false}
      >
        {/* Header */}
        <DialogHeader className="bg-white h-[76px] p-0 rounded-[16px]">
          <div className="flex items-center justify-between px-6 pt-6 pb-5">
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="w-12 h-12 bg-white rounded-[10px] border border-[#e9eaeb] flex items-center justify-center">
                <LuBuilding2 className="w-6 h-6 text-[#414651]" />
              </div>
              {/* Title */}
              <DialogTitle 
                className="text-[#181d27] text-[18px] font-semibold leading-[28px]"
                style={{}}
              >
                Bank Details
              </DialogTitle>
            </div>
            {/* Close Button */}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onClose}
              className="h-10 w-10 rounded-lg hover:bg-gray-100"
            >
              <LuX className="h-6 w-6 text-[#717680]" />
            </Button>
          </div>
          {/* Divider */}
          <div className="h-px bg-[#e9eaeb] w-full" />
        </DialogHeader>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* Bank Information Section */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Bank Name */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{}}
                >
                  Bank
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{}}
                >
                  {bankData.name}
                </div>
              </div>

              {/* City */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{}}
                >
                  City
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{}}
                >
                  {bankData.city || 'N/A'}
                </div>
              </div>

              {/* Created At */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{}}
                >
                  Created At
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{}}
                >
                  {bankData.createdAt ? new Date(bankData.createdAt).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: '2-digit', 
                    year: 'numeric'
                  }) + ' 09:12 PM' : 'N/A'}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Country */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{}}
                >
                  Country
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{}}
                >
                  {bankData.country || 'N/A'}
                </div>
              </div>

              {/* Swift Code */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{}}
                >
                  Swift Code
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{}}
                >
                  {bankData.swiftCode || 'N/A'}
                </div>
              </div>

              {/* Updated At */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{}}
                >
                  Updated At
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{}}
                >
                  {bankData.updatedAt ? new Date(bankData.updatedAt).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: '2-digit', 
                    year: 'numeric'
                  }) + ' 09:12 PM' : 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#e9eaeb] mb-6" />

          {/* Contacts Section */}
          <div className="flex items-center gap-3 mb-6">
            <h3 
              className="text-[20px] font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px]"
              style={{ lineHeight: '100.1%' }}
            >
              Contacts
            </h3>
            <div className="w-5 h-5 bg-[#293fcc] rounded-full flex items-center justify-center">
              <span 
                className="text-white text-[15px] font-semibold leading-[28px]"
                style={{}}
              >
                {contacts.length}
              </span>
            </div>
          </div>

          {/* Contacts List */}
          <div className="space-y-6">
            {contacts.map((contact, index) => (
              <div key={index}>
                <div className="grid grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div className="space-y-4">
                    {/* First Name */}
                    <div>
                      <div 
                        className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                        style={{}}
                      >
                        First Name
                      </div>
                      <div 
                        className="text-[#717680] text-[16px] leading-[24px]"
                        style={{}}
                      >
                        {contact.name}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <div 
                        className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                        style={{}}
                      >
                        Email
                      </div>
                      <div 
                        className="text-[#717680] text-[16px] leading-[24px]"
                        style={{}}
                      >
                        {contact.email}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    {/* Phone Number */}
                    <div>
                      <div 
                        className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                        style={{}}
                      >
                        Phone number
                      </div>
                      <div className="flex items-center gap-2">
                        <span 
                          className="text-[#535862] text-[16px] leading-[24px]"
                          style={{}}
                        >
                          SA
                        </span>
                        <span 
                          className="text-[#717680] text-[16px] leading-[24px]"
                          style={{}}
                        >
                          {contact.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider between contacts */}
                {index < contacts.length - 1 && (
                  <div className="h-px bg-[#e9eaeb] mt-6" />
                )}
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
