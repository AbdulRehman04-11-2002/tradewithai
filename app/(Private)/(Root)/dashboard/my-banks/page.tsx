'use client'

import React, { useState } from 'react';
import { 
  TAB_CONFIG, 
  TabType, 
  BankData,
} from '@/utils/bankTableConfig';
import { ContactFormData } from '@/interfaces/interface';
import { TabNavigation } from '@/components/dashboard/my-banks/TabNavigation';
import { BankTable } from '@/components/dashboard/my-banks/BankTable';
import { PaginationControls } from '@/components/dashboard/my-banks/PaginationControls';
import { AddBankButton } from '@/components/dashboard/my-banks/AddBankButton';
import { BankModals } from '@/components/dashboard/my-banks/BankModals';
import { useBankModals } from '@/utils/useBankModals';
import { useBanks } from '@/services/query/bank.query';

export default function MyBanksPage() {
  // Local state for each component
  const [activeTab, setActiveTab] = useState<TabType>('confirming');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Fetch banks data
  const { data: banks, isLoading, error } = useBanks();
  
  // Modal state management
  const {
    contactDetailsModal,
    addContactModal,
    bankDetailsModal,
    openContactDetailsModal,
    openAddContactModal,
    openBankDetailsModal,
    closeContactDetailsModal,
    closeAddContactModal,
    closeBankDetailsModal,
  } = useBankModals();

  // Filter banks by type and transform data
  const filteredBanks: BankData[] = banks?.filter(bank => 
    bank.type.toLowerCase() === activeTab
  ).map(bank => ({
    id: bank.id || '',
    corporateName: bank.name,
    bankName: bank.name,
    country: bank.country,
    city: bank.city,
    swiftCode: bank.swiftCode,
    contactPerson: bank.contacts[0]?.name || '',
    contactEmail: bank.contacts[0]?.email || '',
    secondaryEmail: bank.contacts[1]?.email || '',
    pointOfContact: bank.contacts[0]?.name || '',
    pointOfContactEmail: bank.contacts[0]?.email || '',
    createdAt: bank.createdAt || '',
    updatedAt: bank.updatedAt || '',
    noOfContacts: bank.contacts.length
  })) || [];

  // Get current tab data
  const currentTabConfig = TAB_CONFIG[activeTab];
  const currentColumns = currentTabConfig.columns;

  // Event handlers
  const handleContactAdded = (contactData: ContactFormData, bank: BankData) => {
    console.log('Contact added:', contactData, 'to bank:', bank);
    // Here you would typically refresh the data or update the state
  };

  const handleViewContact = (bankData: BankData) => {
    // Find the original bank data from the API response
    const originalBank = banks?.find(bank => bank.id === bankData.id);
    if (originalBank) {
      openContactDetailsModal(originalBank);
    }
  };

  const handleViewBankDetails = (bankData: BankData) => {
    // Find the original bank data from the API response
    const originalBank = banks?.find(bank => bank.id === bankData.id);
    if (originalBank) {
      openBankDetailsModal(originalBank);
    }
  };

  return (
    <div className="h-full">
      {/* Header Section with Border */}
      <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.16)] mb-6">
        <div className="flex items-center justify-between p-6">
          <div>
            <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-1">My Banks</h1>
            <p className="text-[#666687] text-base">All the submitted bids are showcased here</p>
          </div>
        </div>
      </div>

      {/* Add Bank Button */}
      <AddBankButton />

      {/* Tab Navigation */}
      <TabNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {/* Bank Table */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-[#666687]">Loading banks...</div>
        </div>
      ) : error ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-red-500">Error loading banks: {error.message}</div>
        </div>
      ) : (
        <BankTable
          activeTab={activeTab}
          data={filteredBanks}
          columns={currentColumns}
          onViewContact={handleViewContact}
          onEditContact={openAddContactModal}
          onViewBankDetails={handleViewBankDetails}
        />
      )}

      {/* Pagination Controls */}
      <PaginationControls
        entriesPerPage={entriesPerPage}
        currentPage={currentPage}
        onEntriesChange={setEntriesPerPage}
        onPageChange={setCurrentPage}
      />

      {/* Modals */}
      <BankModals 
        onContactAdded={handleContactAdded}
        contactDetailsModal={contactDetailsModal}
        addContactModal={addContactModal}
        bankDetailsModal={bankDetailsModal}
        closeContactDetailsModal={closeContactDetailsModal}
        closeAddContactModal={closeAddContactModal}
        closeBankDetailsModal={closeBankDetailsModal}
      />
    </div>
  );
}
