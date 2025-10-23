import React from 'react';

const BidsRequests = () => (
  <div className="bg-white rounded-[16px] h-[548px] w-[264px] p-6 flex flex-col overflow-hidden">
    {/* Title */}
    <div className="mb-6">
      <h3 className="text-heading-4 text-[#1c1c1c]">
        Bids Requests
      </h3>
    </div>

    {/* Cards Container */}
    <div className="flex flex-col gap-3 flex-1 overflow-hidden">
      {/* First Card */}
      <div className="bg-white rounded-[8px] p-3 shadow-[0px_10px_13px_0px_rgba(17,38,146,0.05)] flex-shrink-0">
        <div className="mb-4">
          <p className="text-caption text-[#717171]">
            Request No: 1
          </p>
        </div>
        <h4 className="text-heading-3 text-[#131313] mb-4">
          JS Bank
        </h4>
        <p className="text-body-small text-[#131313] mb-4">
          Pakistan
        </p>
        <p className="text-body-small text-[#131313]">
          Lc Discounting Request
        </p>
      </div>

      {/* Second Card */}
      <div className="bg-white rounded-[8px] p-3 shadow-[0px_10px_13px_0px_rgba(17,38,146,0.05)] flex-shrink-0">
        <div className="mb-4">
          <p className="text-caption text-[#717171]">
            Request No: 2
          </p>
        </div>
        <h4 className="text-heading-3 text-[#131313] mb-4">
          Bank Al habib
        </h4>
        <p className="text-body-small text-[#131313] mb-4">
          Pakistan
        </p>
        <p className="text-body-small text-[#131313]">
          Lc confirmation Request
        </p>
      </div>

      {/* Third Card */}
      <div className="bg-white rounded-[8px] p-3 shadow-[0px_10px_13px_0px_rgba(17,38,146,0.05)] flex-shrink-0">
        <div className="mb-4">
          <p className="text-caption text-[#717171]">
            Request No: 2
          </p>
        </div>
        <h4 className="text-heading-3 text-[#131313] mb-4">
          Meezan Bank
        </h4>
        <p className="text-body-small text-[#131313] mb-4">
          Pakistan
        </p>
        <div className="text-body-small text-[#131313]">
          <p>Lc Confirmation and</p>
          <p>Discounting request</p>
        </div>
      </div>
    </div>

    {/* See Requests Link */}
    <div className="mt-auto pt-3 text-center flex-shrink-0">
      <a href="#" className="text-button text-primary hover:text-primary/80 transition-colors">
        See Requests
      </a>
    </div>
  </div>
);

export default BidsRequests;
