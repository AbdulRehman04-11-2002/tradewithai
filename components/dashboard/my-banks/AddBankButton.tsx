'use client'

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { LuPlus } from 'react-icons/lu';
import AddBankModal from '@/components/modals/AddBankModal';

export const AddBankButton: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      />
    </>
  );
};
