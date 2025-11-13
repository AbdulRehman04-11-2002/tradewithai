'use client';

import React from 'react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Eye } from 'lucide-react';
import { MdAddCircle } from 'react-icons/md';
import { Button } from '@/components/ui/button';
import { RiFolderReceivedFill } from "react-icons/ri";
import { LuFileCheck } from "react-icons/lu";
import { BsFileEarmarkXFill } from "react-icons/bs";
import ViewBidModal from '@/components/forms/request/view-bid-request'; 
import { ITransactionRequest } from '@/interfaces/interface';
import { useRequests } from '@/services/query/request.query';
import { mapRequestToTransaction } from '@/utils/requestHelpers';

const MyRequestsPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedBid, setSelectedBid] = React.useState<ITransactionRequest | null>(null);
  
  const { data: requests, isLoading } = useRequests();

  const handleViewBidsClick = (bid: ITransactionRequest) => {
    setSelectedBid(bid);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBid(null);
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">My Requests</h1>
        <p className="text-gray-600 text-sm sm:text-base">All the submitted bids are showcased here</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="rounded-xl shadow-sm p-4 flex items-center bg-white">
          <div className="p-2 rounded-full bg-blue-700 mr-4">
            <div className="p-3 rounded-full bg-[#4263EB]">
                <RiFolderReceivedFill className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <CardTitle className="text-sm font-medium text-gray-500">Bids Received</CardTitle>
            <CardContent className="p-0 text-2xl sm:text-3xl font-bold text-gray-900">5,189</CardContent>
          </div>
        </Card>
        <Card className="rounded-xl shadow-sm p-4 flex items-center bg-white">
          <div className="p-2 rounded-full bg-orange-600 mr-4">
          <div className="p-3 rounded-full bg-[#F76707]">
            <LuFileCheck className="w-6 h-6 text-white" />
          </div>
          </div>
          <div>
            <CardTitle className="text-sm font-medium text-gray-500">Bids Accepted</CardTitle>
            <CardContent className="p-0 text-2xl sm:text-3xl font-bold text-gray-900">5,67</CardContent>
          </div>
        </Card>
        <Card className="rounded-xl shadow-sm p-4 flex items-center bg-white">
          <div className="p-2 rounded-full bg-[#7048E8] mr-4">
            <div className="p-3 rounded-full bg-[#7950F2]">
                <BsFileEarmarkXFill className="w-6 h-6 text-gray-200" />
            </div>
          </div>
          <div>
            <CardTitle className="text-sm font-medium text-gray-500">Bids Rejected</CardTitle>
            <CardContent className="p-0 text-2xl sm:text-3xl font-bold text-gray-900">983</CardContent>
          </div>
        </Card>
      </div>

      <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">Transaction Requests</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">Ref No</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">Request Date</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">Request Expiry</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">Product Type</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">LC Issuing Bank</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">Beneficiary</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">LC Applicant</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm">LC Amount</TableHead>
              <TableHead className="text-gray-600 font-semibold text-xs sm:text-sm text-right flex items-center justify-end">
                Action
                <Button variant="ghost" size="icon" className="ml-2 w-6 h-6 sm:w-8 sm:h-8">
                  <MdAddCircle className="w-4 h-4 text-gray-600" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center text-gray-500 py-8">
                  Loading...
                </TableCell>
              </TableRow>
            ) : requests && requests.length > 0 ? (
              requests.map((request) => {
                const transactionRequest = mapRequestToTransaction(request);
                return (
                  <TableRow key={request.id}>
                    <TableCell className="font-medium text-gray-800 text-xs sm:text-sm">{transactionRequest.refNo}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.requestDate}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.requestExpiry}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.productType}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.lcIssuingBank}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.beneficiary}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.lcApplicant}</TableCell>
                    <TableCell className="text-gray-700 text-xs sm:text-sm">{transactionRequest.lcAmount}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        className="text-black hover:text-gray-800 text-xs sm:text-sm p-1 sm:p-2 font-medium"
                        onClick={() => handleViewBidsClick(transactionRequest)}
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" /> View Bids
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="text-center text-gray-500 py-8">
                  No requests found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ViewBidModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        bidData={selectedBid}
      />
    </div>
  );
};

export default MyRequestsPage;
