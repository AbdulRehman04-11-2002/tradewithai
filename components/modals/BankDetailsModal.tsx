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
        className="max-w-[688px]! p-0 bg-white rounded-[16px]! shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)]"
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
                style={{ fontFamily: 'Roboto, sans-serif' }}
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
        <div className="p-6">
          {/* Bank Information Section */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Bank Name */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Bank
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  {bankData.name}
                </div>
              </div>

              {/* City */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  City
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  {bankData.city || 'N/A'}
                </div>
              </div>

              {/* Created At */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Created At
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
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
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Country
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  {bankData.country || 'N/A'}
                </div>
              </div>

              {/* Swift Code */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Swift Code
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  {bankData.swiftCode || 'N/A'}
                </div>
              </div>

              {/* Updated At */}
              <div>
                <div 
                  className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Updated At
                </div>
                <div 
                  className="text-[#717680] text-[16px] leading-[24px]"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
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
              style={{ fontFamily: 'Roboto, sans-serif', lineHeight: '100.1%' }}
            >
              Contacts
            </h3>
            <div className="w-5 h-5 bg-[#293fcc] rounded-full flex items-center justify-center">
              <span 
                className="text-white text-[15px] font-semibold leading-[28px]"
                style={{ fontFamily: 'Roboto, sans-serif' }}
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
                        style={{ fontFamily: 'Roboto, sans-serif' }}
                      >
                        First Name
                      </div>
                      <div 
                        className="text-[#717680] text-[16px] leading-[24px]"
                        style={{ fontFamily: 'Roboto, sans-serif' }}
                      >
                        {contact.name}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <div 
                        className="text-[#414651] text-[16px] font-black leading-[20px] mb-1"
                        style={{ fontFamily: 'Roboto, sans-serif' }}
                      >
                        Email
                      </div>
                      <div 
                        className="text-[#717680] text-[16px] leading-[24px]"
                        style={{ fontFamily: 'Roboto, sans-serif' }}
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
                        style={{ fontFamily: 'Roboto, sans-serif' }}
                      >
                        Phone number
                      </div>
                      <div className="flex items-center gap-2">
                        <span 
                          className="text-[#535862] text-[16px] leading-[24px]"
                          style={{ fontFamily: 'Roboto, sans-serif' }}
                        >
                          SA
                        </span>
                        <span 
                          className="text-[#717680] text-[16px] leading-[24px]"
                          style={{ fontFamily: 'Roboto, sans-serif' }}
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
