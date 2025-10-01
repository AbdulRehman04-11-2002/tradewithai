'use client'

import React from 'react';
import BankDetailsModal from '@/components/modals/BankDetailsModal';
import AddContactModal from '@/components/modals/AddContactModal';
import { BankData } from '@/utils/bankTableConfig';
import { BankModalsProps } from '@/interfaces/interface';

export const BankModals: React.FC<BankModalsProps> = ({ onContactAdded }) => {
  const [bankDetailsModal, setBankDetailsModal] = React.useState<{
    isOpen: boolean;
    selectedBank: BankData | null;
  }>({ isOpen: false, selectedBank: null });

  const [addContactModal, setAddContactModal] = React.useState<{
    isOpen: boolean;
    editingBank: BankData | null;
  }>({ isOpen: false, editingBank: null });

  const openBankDetailsModal = (bank: BankData) => {
    setBankDetailsModal({ isOpen: true, selectedBank: bank });
  };

  const closeBankDetailsModal = () => {
    setBankDetailsModal({ isOpen: false, selectedBank: null });
  };

  const openAddContactModal = (bank: BankData) => {
    setAddContactModal({ isOpen: true, editingBank: bank });
  };

  const closeAddContactModal = () => {
    setAddContactModal({ isOpen: false, editingBank: null });
  };

  const handleAddContact = (contactData: { name: string; phone: string; email: string }) => {
    // Here you would typically make an API call to add the contact
    console.log('Adding contact:', contactData, 'to bank:', addContactModal.editingBank);
    
    // Notify parent component if callback provided
    if (onContactAdded && addContactModal.editingBank) {
      onContactAdded(contactData, addContactModal.editingBank);
    }
    
    // Close the modal
    closeAddContactModal();
  };

  return (
    <>
      <BankDetailsModal 
        isOpen={bankDetailsModal.isOpen}
        onClose={closeBankDetailsModal}
        bankData={bankDetailsModal.selectedBank}
      />

      <AddContactModal
        isOpen={addContactModal.isOpen}
        onClose={closeAddContactModal}
        onSubmit={handleAddContact}
      />
    </>
  );
};
