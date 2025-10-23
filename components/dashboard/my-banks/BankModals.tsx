'use client'

import React from 'react';
import ContactDetailsModal from '@/components/modals/ContactDetailsModal';
import AddContactModal from '@/components/modals/AddContactModal';
import BankDetailsModal from '@/components/modals/BankDetailsModal';
import { BankModalsProps } from '@/interfaces/interface';

export const BankModals: React.FC<BankModalsProps> = ({ 
  contactDetailsModal,
  addContactModal,
  bankDetailsModal,
  closeContactDetailsModal,
  closeAddContactModal,
  closeBankDetailsModal
}) => {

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
        bankId={addContactModal.editingBank?.id || ''}
      />

      <BankDetailsModal
        isOpen={bankDetailsModal.isOpen}
        onClose={closeBankDetailsModal}
        bankData={bankDetailsModal.selectedBank}
      />
    </>
  );
};
