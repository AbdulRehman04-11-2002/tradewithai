'use client'

import React, { useState } from 'react';
import { 
  TAB_CONFIG, 
  TabType, 
  BankData,
} from '@/utils/bankTableConfig';
import { BankFormData, ContactFormData } from '@/interfaces/interface';
import { TabNavigation } from '@/components/dashboard/my-banks/TabNavigation';
import { BankTable } from '@/components/dashboard/my-banks/BankTable';
import { PaginationControls } from '@/components/dashboard/my-banks/PaginationControls';
import { AddBankButton } from '@/components/dashboard/my-banks/AddBankButton';
import { BankModals } from '@/components/dashboard/my-banks/BankModals';
import { useBankModals } from '@/utils/useBankModals';

export default function MyBanksPage() {
  // Local state for each component
  const [activeTab, setActiveTab] = useState<TabType>('confirming');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Modal state management
  const {
    bankDetailsModal,
    addContactModal,
    openBankDetailsModal,
    openAddContactModal,
    closeBankDetailsModal,
    closeAddContactModal,
  } = useBankModals();

  // Get current tab data
  const currentTabConfig = TAB_CONFIG[activeTab];
  const currentData = currentTabConfig.data;
  const currentColumns = currentTabConfig.columns;

  // Event handlers
  const handleBankAdded = (bankData: BankFormData) => {
    console.log('Bank added:', bankData);
    // Here you would typically refresh the data or update the state
  };

  const handleContactAdded = (contactData: ContactFormData, bank: BankData) => {
    console.log('Contact added:', contactData, 'to bank:', bank);
    // Here you would typically refresh the data or update the state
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
      <AddBankButton onBankAdded={handleBankAdded} />

      {/* Tab Navigation */}
      <TabNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {/* Bank Table */}
      <BankTable
        activeTab={activeTab}
        data={currentData}
        columns={currentColumns}
        onViewContact={openBankDetailsModal}
        onEditContact={openAddContactModal}
      />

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
        bankDetailsModal={bankDetailsModal}
        addContactModal={addContactModal}
        closeBankDetailsModal={closeBankDetailsModal}
        closeAddContactModal={closeAddContactModal}
      />
    </div>
  );
}
