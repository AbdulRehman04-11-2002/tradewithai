'use client'

import React from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LuEye, LuPencil } from 'react-icons/lu';
import { cn } from '@/lib/utils';
import { BankData, TableColumn } from '@/utils/bankTableConfig';
import { BankTableProps } from '@/interfaces/interface';

export const BankTable: React.FC<BankTableProps> = ({
  activeTab,
  data,
  columns,
  onViewContact,
  onEditContact,
  onViewBankDetails,
}) => {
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
              onClick={(e) => {
                e.stopPropagation();
                onViewContact(bank);
              }}
            >
              <LuEye className="h-4 w-4 text-gray-600" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 hover:bg-gray-100"
              onClick={(e) => {
                e.stopPropagation();
                onEditContact(bank);
              }}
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
    <div className="bg-white shadow-sm border-l border-r border-b mx-6">
      <Table>
        <TableHeader className="bg-[rgba(41,63,204,0.14)]">
          <TableRow className="border-none hover:bg-transparent">
            {columns.map((column) => (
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
          {data.map((bank) => (
            <TableRow 
              key={bank.id} 
              className="border-[#f6f6f9] hover:bg-gray-50 cursor-pointer"
              onClick={() => onViewBankDetails?.(bank)}
            >
              {columns.map((column) => renderTableCell(bank, column))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
