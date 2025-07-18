import React from 'react';

const BidsRequests = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm h-[105%]">
    <h3 className="text-lg font-bold text-gray-900 mb-4">Bids Requests</h3>

    <div className="space-y-8">
      <div className=" shadow p-2 rounded-2xl">
        <p className="text-sm text-gray-500 mb-1">Request No: 1</p>
        <p className="font-bold text-gray-900">JS Bank</p>
        <p className="text-sm text-gray-600">Pakistan</p>
        <p className="text-sm text-gray-600">Lc Discounting Request</p>
      </div>

      <div className=" shadow p-2 rounded-2xl">
        <p className="text-sm text-gray-500 mb-1">Request No: 2</p>
        <p className="font-bold text-gray-900">Bank Al habib</p>
        <p className="text-sm text-gray-600">Pakistan</p>
        <p className="text-sm text-gray-600">Lc confirmation Request</p>
      </div>

      <div className=" shadow p-2 rounded-2xl">
        <p className="text-sm text-gray-500 mb-1">Request No: 2</p>
        <p className="font-bold text-gray-900">Meezan Bank</p>
        <p className="text-sm text-gray-600">Pakistan</p>
        <p className="text-sm text-gray-600">Lc Confirmation and Discounting request</p>
      </div>
    </div>

    <div className='items-center justify-center text-center'>
    <button className="text-blue-600 text-center text-sm font-medium mt-8">
      See Requests
    </button>
    </div>
  </div>
);

export default BidsRequests;
