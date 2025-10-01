'use client'

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { LuPlus } from 'react-icons/lu';
import AddBankModal from '@/components/modals/AddBankModal';
import { AddBankButtonProps, BankFormData } from '@/interfaces/interface';

export const AddBankButton: React.FC<AddBankButtonProps> = ({ onBankAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddBank = (bankData: BankFormData) => {
    // Here you would typically make an API call to add the bank
    console.log('Adding bank:', bankData);
    
    // Notify parent component if callback provided
    if (onBankAdded) {
      onBankAdded(bankData);
    }
    
    // Close the modal
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="flex justify-end mb-4 px-6">
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#ffe4be] text-black font-bold text-xl px-4 py-3 h-[47px] rounded-[9px] border border-[rgba(0,0,0,0.25)] hover:bg-[#ffe4be]/90"
        >
          <LuPlus className="h-[34px] w-[34px] mr-3" />
          Add Bank
        </Button>
      </div>

      <AddBankModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddBank}
      />
    </>
  );
};
