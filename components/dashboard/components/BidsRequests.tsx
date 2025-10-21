import React from 'react';

const BidsRequests = () => (
  <div className="bg-white overflow-clip relative rounded-[16px] h-[548px] w-[264px]">
    {/* Title */}
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[24px] rounded-[8px] top-[24px] w-[224px]">
      <p className="font-semibold leading-[20px] relative shrink-0 text-[14px] text-[#1c1c1c] w-full whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 600 }}>
        Bids Requests
      </p>
    </div>

    {/* First Card */}
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[122px] items-start left-[24px] p-[11px] rounded-[8px] shadow-[0px_10px_13px_0px_rgba(17,38,146,0.05)] top-[60px] w-[224px]">
      <div className="content-stretch flex gap-[68px] items-start relative shrink-0">
        <div className="content-stretch flex gap-[161px] items-center justify-center relative shrink-0">
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
            <div className="content-stretch flex gap-[2px] items-center justify-center relative shrink-0">
              <p className="font-normal leading-[normal] relative shrink-0 text-[#717171] text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
                Request No: 1
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="font-bold leading-[0px] relative shrink-0 text-[#131313] text-[16px] w-[63px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
        JS Bank
      </p>
      <p className="font-normal leading-[0px] relative shrink-0 text-[#131313] text-[12px] w-[68px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        Pakistan
      </p>
      <p className="font-normal leading-[0px] relative shrink-0 text-[#131313] text-[12px] w-[165px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        Lc Discounting Request
      </p>
    </div>

    {/* Second Card */}
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[122px] items-start left-[24px] p-[11px] rounded-[8px] shadow-[0px_10px_13px_0px_rgba(17,38,146,0.05)] top-[198px] w-[224px]">
      <div className="content-stretch flex gap-[68px] items-start relative shrink-0">
        <div className="content-stretch flex gap-[161px] items-center justify-center relative shrink-0">
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
            <div className="content-stretch flex gap-[2px] items-center justify-center relative shrink-0">
              <p className="font-normal leading-[normal] relative shrink-0 text-[#717171] text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
                Request No: 2
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="font-bold leading-[0px] relative shrink-0 text-[#131313] text-[16px] w-[117px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
        Bank Al habib
      </p>
      <p className="font-normal leading-[0px] relative shrink-0 text-[#131313] text-[12px] w-[68px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        Pakistan
      </p>
      <p className="font-normal leading-[0px] relative shrink-0 text-[#131313] text-[12px] w-[165px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        Lc confirmation Request
      </p>
    </div>

    {/* Third Card */}
    <div className="absolute bg-white h-[142px] left-[24px] rounded-[8px] shadow-[0px_10px_13px_0px_rgba(17,38,146,0.05)] top-[336px] w-[224px]">
      <div className="absolute content-stretch flex gap-[68px] items-start left-[11px] top-[11px]">
        <div className="content-stretch flex gap-[161px] items-center justify-center relative shrink-0">
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
            <div className="content-stretch flex gap-[2px] items-center justify-center relative shrink-0">
              <p className="font-normal leading-[normal] relative shrink-0 text-[#717171] text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
                Request No: 2
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="absolute font-bold leading-[0px] left-[11px] text-[#131313] text-[16px] top-[49px] w-[117px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
        Meezan Bank
      </p>
      <p className="absolute font-normal leading-[0px] left-[11px] text-[#131313] text-[12px] top-[73px] w-[68px] whitespace-pre-wrap" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        Pakistan
      </p>
      <div className="absolute font-normal leading-[0px] left-[11px] text-[12px] text-black top-[97px] whitespace-nowrap" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        <p className="mb-0">Lc Confirmation and</p>
        <p>&nbsp;</p>
      </div>
      <p className="absolute font-normal leading-[0px] left-[11px] text-[12px] text-black top-[115px]" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
        Discounting request
      </p>
    </div>

    {/* See Requests Link */}
    <a className="absolute cursor-pointer flex flex-col font-semibold justify-center leading-[0] left-[92px] not-italic text-[#225cc5] text-[14px] top-[520px] translate-y-[-50%] whitespace-nowrap" style={{ fontFamily: 'Inter', fontWeight: 600 }}>
      <p className="leading-[0px]">See Requests</p>
    </a>
  </div>
);

export default BidsRequests;
