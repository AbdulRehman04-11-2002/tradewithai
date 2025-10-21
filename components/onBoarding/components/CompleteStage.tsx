import React from "react";
import { IoCloseOutline, IoShieldCheckmarkOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

interface Props {
  domain: string;
  progress: number;
  onBack?: () => void;
  onCancel?: () => void;
}

// Custom Progress Bar Component matching Figma specifications
const CustomProgressBar = ({ progress, isComplete }: { progress: number; isComplete: boolean }) => {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.23)] rounded-lg p-6 w-[328px] h-[80px] flex items-center gap-2">
      {/* Icon Container */}
      <div className={`flex items-center justify-center w-10 h-10 rounded-full p-1 ${
        isComplete ? 'bg-[#198038]' : 'bg-white border-2 border-[#0043ce]'
      }`}>
        {isComplete ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0043ce] animate-spin">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
      </div>

      {/* Progress Info */}
      <div className="flex-1 flex flex-col gap-1">
        {/* Percentage and Status */}
        <div className="flex items-end gap-2">
          <span className="text-[18px] font-bold text-neutral-800 leading-[28px]">
            {progress}%
          </span>
          <span className="text-[10px] font-medium text-[#6f6f6f] leading-[16px] tracking-[0.5px] pb-1">
            {isComplete ? "Completed" : "Verifying..."}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-[#e0e0e0] rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-300 ${
              isComplete ? 'bg-[#198038]' : 'bg-[#0043ce]'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default function CompleteStage({ domain, progress, onBack, onCancel }: Props) {
  const isComplete = progress >= 100;
  const displayProgress = Math.min(progress, 100);

  return (
    <div className="bg-[#f6f6f9] min-h-screen flex items-center justify-center p-4">
      {/* Main Modal Container */}
      <div className="w-[829px] shadow-lg rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#f6f6f9] border-b border-[#eaeaef] px-8 py-3 flex items-center justify-between h-[64px] rounded-t-lg">
          <span className="text-[#5b616a] font-medium text-xl tracking-[0.5px]" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
            3/3
          </span>
          <button 
            onClick={onCancel}
            className="bg-white border border-[#dcdce4] rounded p-2.5 hover:bg-gray-50 transition-colors"
          >
            <IoCloseOutline className="w-3 h-3 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="bg-white px-8 py-8">
          {/* Title */}
          <h1 className="text-[#32324d] text-[32px] font-semibold text-center mb-6 leading-[40px]" style={{ fontFamily: 'Roboto', fontWeight: 600 }}>
            Complete your onboarding
          </h1>

          {/* Resend Configuration Section */}
          <div className="max-w-[422px] mx-auto">
            {/* Resend Configuration Header */}
            <div className="text-center mb-6">
              <h2 className="text-[#32324d] text-xl font-medium mb-6" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                Resend Configuration
              </h2>
            </div>

            {/* Domain Input */}
            <div className="mb-6">
              <label className="block text-[#32324d] text-base font-medium mb-2" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                Domain:
              </label>
              <div className="bg-white border border-[#eaeaea] rounded-lg h-[46px] px-3 py-4 flex items-center">
                <span className="text-[#8e8ea9] text-xs font-bold" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
                  {domain || "YourDomain.com"}
                </span>
              </div>
            </div>

            {/* Progress Section */}
            <div className="flex flex-col items-center mb-6">
              <CustomProgressBar progress={displayProgress} isComplete={isComplete} />
              
              {/* Status Message */}
              <div className="flex items-center gap-2 mt-4">
                {isComplete ? (
                  <IoShieldCheckmarkOutline className="w-[15px] h-[15px] text-[#198038]" />
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="animate-spin">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="60 40" className="text-[#0043ce]"/>
                  </svg>
                )}
                <p className="text-[#32324d] text-base font-semibold" style={{ fontFamily: 'Roboto', fontWeight: 600 }}>
                  {isComplete ? "Congratulations your domain has been added!" : "Verifying your domain....."}
                </p>
              </div>
            </div>

            {/* Sender Prefix Input - Only show when complete */}
            {isComplete && (
              <div className="mt-6">
                <label className="block text-[#32324d] text-xs font-bold mb-1" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
                  Sender Prefix
                </label>
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="eg.Info@yourdomain.com"
                    className="w-full h-[40px] border border-[#dcdce4] rounded bg-white text-xs placeholder:text-[rgba(50,50,77,0.36)]"
                    style={{ fontFamily: 'Roboto', fontWeight: 500 }}
                  />
                </div>
                {/* Optional text positioned below the input field on the right side */}
                <div className="flex justify-end mt-1">
                  <span className="text-[rgba(50,50,77,0.72)] text-xs font-light leading-[16px]" style={{ fontFamily: 'Roboto', fontWeight: 300 }}>
                    Optional
                  </span>
                </div>
                {/* Additional spacing below Optional text */}
                <div className="mt-4"></div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f6f6f9] border-t border-[#eaeaef] px-5 py-4 h-[68px] rounded-b-lg">
          <div className="flex items-center justify-between">
            {/* Back Button */}
            <Button
              variant="outline"
              onClick={onBack}
              className="border border-[#dcdce4] bg-white text-[#32324d] font-bold px-4 py-2.5 hover:bg-gray-50"
              style={{ fontFamily: 'Roboto', fontWeight: 700 }}
            >
              Back
            </Button>

            {/* Progress Indicators */}
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-[#293fcc]" />
              <div className="w-4 h-4 rounded-full bg-[#293fcc]" />
              <div className="w-4 h-4 rounded-full bg-[#293fcc]" />
            </div>

            {/* Next/Complete Button */}
            <Link href='/dashboard'>
              <Button
                className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white font-bold px-4 py-2.5 flex items-center gap-2"
                style={{ fontFamily: 'Roboto', fontWeight: 700 }}
                disabled={!isComplete}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
                </svg>
                {isComplete ? "Let's Explore Tredora" : "Next"}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
