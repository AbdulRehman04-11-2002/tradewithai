'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Building2, UploadCloud, Download } from 'lucide-react';

interface ViewBidModalProps {
  isOpen: boolean;
  onClose: () => void;
  bidData: {
    refNo: string;
    requestDate: string;
    requestExpiry: string;
    productType: string;
    lcIssuingBank: string;
    beneficiary: string;
    lcApplicant: string;
    lcAmount: string;
  } | null;
}

const ViewBidModal: React.FC<ViewBidModalProps> = ({ isOpen, onClose, bidData }) => {
  if (!bidData) {
    return null;
  }

  const bidDetails = [
    { label: 'Ref No', value: bidData.refNo },
    { label: 'Req Date', value: bidData.requestDate },
    { label: 'Request Expiry', value: bidData.requestExpiry },
    { label: 'Product Type', value: bidData.productType },
    { label: 'LC Issuing Bank', value: bidData.lcIssuingBank },
    { label: 'Beneficiary', value: bidData.beneficiary },
    { label: 'LC Applicant', value: bidData.lcApplicant },
    { label: 'LC Amount', value: bidData.lcAmount },
  ];

  const rows = [];
  for (let i = 0; i < bidDetails.length; i += 2) {
    rows.push(bidDetails.slice(i, i + 2));
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] md:max-w-xl lg:max-w-2xl p-4 sm:p-6 rounded-xl shadow-lg">
        <DialogHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gray-100">
              <Building2 className="w-5 h-5 text-gray-700" />
            </div>
            <DialogTitle className="text-lg sm:text-xl font-semibold text-gray-900">Bids</DialogTitle>
          </div>
            
        </DialogHeader>

        <div className="py-4 space-y-4">
          {/* Bid Details Grid with Separators */}
          {rows.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:text-base">
                {row.map((detail) => (
                  <div key={detail.label} className="col-span-1">
                    <p className="text-gray-500 font-medium">{detail.label}</p>
                    <p className="text-gray-800 font-semibold">{detail.value}</p>
                  </div>
                ))}
              </div>
              {rowIndex < rows.length - 1 && (
                <hr className="my-2 border-gray-200 col-span-full" />
              )}
            </React.Fragment>
          ))}

          <hr className="my-4 border-gray-200" />
          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Upload Documents</h3>
            <div className="flex items-center justify-between p-3 border border-gray-300 rounded-md bg-gray-50">
              <div className="flex items-center gap-2 text-gray-700">
                <UploadCloud className="w-5 h-5" />
                <span>Documents</span>
              </div>
              <Button variant="ghost" size="icon" className="hover:bg-gray-200 rounded-full">
                <Download className="w-5 h-5 text-gray-600" />
              </Button>
            </div>
          </div>

          <div className="pt-2">
            <ul className="list-disc pl-5 text-gray-700 text-sm sm:text-base space-y-1">
              <li>Documents</li>
              <li>Bids</li>
              <li>Workflow</li>
              <li>Status Tracker</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewBidModal;
