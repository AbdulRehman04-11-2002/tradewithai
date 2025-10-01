'use client'

import React from 'react';
import { Button } from '@/components/ui/button';
import { PaginationArrow, EntriesDropdown } from '@/components/helper/pagination-helpers';
import { PaginationControlsProps } from '@/interfaces/interface';

export const PaginationControls: React.FC<PaginationControlsProps> = ({
  entriesPerPage,
  currentPage,
  onEntriesChange,
  onPageChange,
}) => {
  const handlePreviousPage = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (onPageChange) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-between mt-4 px-6 pb-6">
      <EntriesDropdown 
        entriesPerPage={entriesPerPage}
        onEntriesChange={onEntriesChange}
      />
      
      <div className="flex items-center gap-2">
        <PaginationArrow 
          direction="left" 
          disabled={currentPage === 1}
          onClick={handlePreviousPage}
        />
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-white border-none shadow-sm text-[#271fe0] font-bold"
        >
          {currentPage}
        </Button>
        <PaginationArrow 
          direction="right" 
          disabled={false}
          onClick={handleNextPage}
        />
      </div>
    </div>
  );
};
