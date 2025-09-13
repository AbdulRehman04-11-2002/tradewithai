'use client'

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LuEye, LuPlus, LuChevronDown, LuChevronLeft, LuChevronRight, LuPencil } from 'react-icons/lu';
import { cn } from '@/lib/utils';
import { 
  TAB_CONFIG, 
  TabType, 
  BankData,
  TableColumn 
} from '@/utils/bankTableConfig';
import BankDetailsModal from '@/components/modals/BankDetailsModal';
import AddContactModal from '@/components/modals/AddContactModal';
import AddBankModal from '@/components/modals/AddBankModal';

export default function MyBanksPage() {
  const [activeTab, setActiveTab] = useState<TabType>('confirming');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBank, setSelectedBank] = useState<BankData | null>(null);
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);
  const [editingBank, setEditingBank] = useState<BankData | null>(null);
  const [isAddBankModalOpen, setIsAddBankModalOpen] = useState(false);

  const currentTabConfig = TAB_CONFIG[activeTab];
  const currentData = currentTabConfig.data;
  const currentColumns = currentTabConfig.columns;

  const PaginationArrow = ({ direction, disabled }: { direction: 'left' | 'right'; disabled?: boolean }) => (
    <Button
      variant="outline"
      size="icon"
      className={cn(
        "h-8 w-8 border-[#eaeaef]",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      disabled={disabled}
    >
      {direction === 'left' ? (
        <LuChevronLeft className="h-4 w-4" />
      ) : (
        <LuChevronRight className="h-4 w-4" />
      )}
    </Button>
  );

  const EntriesDropdown = () => (
    <div className="flex items-center gap-2">
      <div className="relative bg-white border border-[#eaeaef] rounded-[4px] shadow-sm h-8 w-[55px]">
        <select 
          value={entriesPerPage}
          onChange={(e) => setEntriesPerPage(Number(e.target.value))}
          className="appearance-none bg-transparent w-full h-full px-3 text-xs font-bold text-[#32324d] border-none outline-none"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
        <LuChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-[#32324d] pointer-events-none" />
      </div>
      <span className="text-[#8e8ea9] text-xs">Entries per page</span>
    </div>
  );

  const handleViewContact = (bank: BankData) => {
    setSelectedBank(bank);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBank(null);
  };

  const handleEditContact = (bank: BankData) => {
    setEditingBank(bank);
    setIsAddContactModalOpen(true);
  };

  const handleCloseAddContactModal = () => {
    setIsAddContactModalOpen(false);
    setEditingBank(null);
  };

  const handleAddContact = (contactData: { name: string; phone: string; email: string }) => {
    // Here you would typically make an API call to add the contact
    console.log('Adding contact:', contactData, 'to bank:', editingBank);
    // For now, just close the modal
    handleCloseAddContactModal();
  };

  const handleAddBank = (bankData: {
    bankType: 'confirming' | 'current' | 'preferred' | 'advising';
    country: string;
    city: string;
    bankName: string;
    swiftCode: string;
    contactName: string;
    contactPhone: string;
    contactEmail: string;
    countryCode: string;
  }) => {
    // Here you would typically make an API call to add the bank
    console.log('Adding bank:', bankData);
    // For now, just close the modal
    setIsAddBankModalOpen(false);
  };

  const renderTableCell = (bank: BankData, column: TableColumn) => {
    const value = bank[column.key as keyof BankData];
    
    if (column.key === 'actions') {
      return (
        <TableCell key={column.key} className="py-4">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 hover:bg-gray-100"
              onClick={() => handleViewContact(bank)}
            >
              <LuEye className="h-4 w-4 text-gray-600" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 hover:bg-gray-100"
              onClick={() => handleEditContact(bank)}
            >
              <LuPencil className="h-4 w-4 text-gray-600" />
            </Button>
          </div>
        </TableCell>
      );
    }

    return (
      <TableCell 
        key={column.key}
        className={cn(
          "text-[#32324d] py-4",
          column.key === (activeTab === 'confirming' ? 'corporateName' : 'bankName') && "font-semibold px-4"
        )}
      >
        {value}
      </TableCell>
    );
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

      {/* Add Bank Button - Top Right of Table */}
      <div className="flex justify-end mb-4 px-6">
        <Button 
          onClick={() => setIsAddBankModalOpen(true)}
          className="bg-[#ffe4be] text-black font-bold text-xl px-4 py-3 h-[47px] rounded-[9px] border border-[rgba(0,0,0,0.25)] hover:bg-[#ffe4be]/90"
        >
          <LuPlus className="h-[34px] w-[34px] mr-3" />
          Add Bank
        </Button>
      </div>

      {/* Tabs Taking Full Width of Table */}
      <div className="flex w-full px-6">
        {Object.entries(TAB_CONFIG).map(([key, config]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as TabType)}
            className={cn(
              "flex-1 px-6 py-3 text-lg font-bold rounded-tl-[4px] rounded-tr-[4px] border-t border-l border-r transition-all",
              activeTab === key 
                ? "bg-[#293fcc] text-white" 
                : "bg-white text-black border-[#dbdbdb]"
            )}
          >
            {config.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white shadow-sm border-l border-r border-b mx-6">
        <Table>
          <TableHeader className="bg-[rgba(41,63,204,0.14)]">
            <TableRow className="border-none hover:bg-transparent">
              {currentColumns.map((column) => (
                <TableHead 
                  key={column.key}
                  className={cn(
                    "text-[#666687] text-[11px] font-bold uppercase py-4",
                    column.className,
                    column.key === (activeTab === 'confirming' ? 'corporateName' : 'bankName') && "px-4"
                  )}
                >
                  {column.label.split('\n').map((line, index) => (
                    <React.Fragment key={index}>
                        <div className={`${column.label.split('\n').length > 1 ? 'py-1' : ''}`}>
                        {line}
                        {index < column.label.split('\n').length - 1 && <br />}
                        </div>       
                    </React.Fragment>
                  ))}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentData.map((bank) => (
              <TableRow key={bank.id} className="border-[#f6f6f9] hover:bg-gray-50">
                {currentColumns.map((column) => renderTableCell(bank, column))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 px-6 pb-6">
        <EntriesDropdown />
        
        <div className="flex items-center gap-2">
          <PaginationArrow direction="left" disabled={currentPage === 1} />
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-white border-none shadow-sm text-[#271fe0] font-bold"
          >
            {currentPage}
          </Button>
          <PaginationArrow direction="right" disabled={currentPage === 1} />
        </div>
      </div>

      {/* Bank Details Modal */}
      <BankDetailsModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        bankData={selectedBank}
      />

      {/* Add Contact Modal */}
      <AddContactModal
        isOpen={isAddContactModalOpen}
        onClose={handleCloseAddContactModal}
        onSubmit={handleAddContact}
      />

      {/* Add Bank Modal */}
      <AddBankModal
        isOpen={isAddBankModalOpen}
        onClose={() => setIsAddBankModalOpen(false)}
        onSubmit={handleAddBank}
      />
    </div>
  );
}
