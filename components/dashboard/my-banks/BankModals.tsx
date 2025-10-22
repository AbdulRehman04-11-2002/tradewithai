'use client'

import React from 'react';
import ContactDetailsModal from '@/components/modals/ContactDetailsModal';
import AddContactModal from '@/components/modals/AddContactModal';
import BankDetailsModal from '@/components/modals/BankDetailsModal';
import { BankModalsProps } from '@/interfaces/interface';

export const BankModals: React.FC<BankModalsProps> = ({ 
  onContactAdded,
  contactDetailsModal,
  addContactModal,
  bankDetailsModal,
  closeContactDetailsModal,
  closeAddContactModal,
  closeBankDetailsModal
}) => {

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
      <ContactDetailsModal 
        isOpen={contactDetailsModal.isOpen}
        onClose={closeContactDetailsModal}
        bankData={contactDetailsModal.selectedBank}
      />

      <AddContactModal
        isOpen={addContactModal.isOpen}
        onClose={closeAddContactModal}
        onSubmit={handleAddContact}
      />

      <BankDetailsModal
        isOpen={bankDetailsModal.isOpen}
        onClose={closeBankDetailsModal}
        bankData={bankDetailsModal.selectedBank}
      />
    </>
  );
};
