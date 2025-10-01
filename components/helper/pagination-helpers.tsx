import React from 'react';
import { Button } from '@/components/ui/button';
import { LuChevronLeft, LuChevronRight, LuChevronDown } from 'react-icons/lu';
import { cn } from '@/lib/utils';
import { PaginationArrowProps, EntriesDropdownProps } from '@/interfaces/interface';

export const PaginationArrow: React.FC<PaginationArrowProps> = ({ direction, disabled, onClick }) => (
  <Button
    variant="outline"
    size="icon"
    className={cn(
      "h-8 w-8 border-[#eaeaef]",
      disabled && "opacity-50 cursor-not-allowed"
    )}
    disabled={disabled}
    onClick={onClick}
  >
    {direction === 'left' ? (
      <LuChevronLeft className="h-4 w-4" />
    ) : (
      <LuChevronRight className="h-4 w-4" />
    )}
  </Button>
);

export const EntriesDropdown: React.FC<EntriesDropdownProps> = ({ 
  entriesPerPage, 
  onEntriesChange 
}) => (
  <div className="flex items-center gap-2">
    <div className="relative bg-white border border-[#eaeaef] rounded-[4px] shadow-sm h-8 w-[55px]">
      <select 
        value={entriesPerPage}
        onChange={(e) => onEntriesChange(Number(e.target.value))}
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
