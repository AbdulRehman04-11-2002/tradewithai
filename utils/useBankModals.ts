import { useState } from 'react';
import { BankData } from './bankTableConfig';
import { Bank } from '@/services/interface/bank/bank.interface';
import { ContactDetailsModalState, AddContactModalState, BankDetailsModalState } from '@/interfaces/interface';

export const useBankModals = () => {
  const [contactDetailsModal, setContactDetailsModal] = useState<ContactDetailsModalState>({
    isOpen: false,
    selectedBank: null,
  });

  const [addContactModal, setAddContactModal] = useState<AddContactModalState>({
    isOpen: false,
    editingBank: null,
  });

  const [bankDetailsModal, setBankDetailsModal] = useState<BankDetailsModalState>({
    isOpen: false,
    selectedBank: null,
  });

  const openContactDetailsModal = (bank: Bank) => {
    setContactDetailsModal({ isOpen: true, selectedBank: bank });
  };

  const closeContactDetailsModal = () => {
    setContactDetailsModal({ isOpen: false, selectedBank: null });
  };

  const openAddContactModal = (bank: BankData) => {
    setAddContactModal({ isOpen: true, editingBank: bank });
  };

  const closeAddContactModal = () => {
    setAddContactModal({ isOpen: false, editingBank: null });
  };

  const openBankDetailsModal = (bank: Bank) => {
    setBankDetailsModal({ isOpen: true, selectedBank: bank });
  };

  const closeBankDetailsModal = () => {
    setBankDetailsModal({ isOpen: false, selectedBank: null });
  };

  return {
    contactDetailsModal,
    addContactModal,
    bankDetailsModal,
    openContactDetailsModal,
    closeContactDetailsModal,
    openAddContactModal,
    closeAddContactModal,
    openBankDetailsModal,
    closeBankDetailsModal,
  };
};
