import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";

interface Props {
  useOwnDb: boolean | null;
  onDbChange: (value: boolean) => void;
  onNext: () => void;
  onBack: () => void;
  onCancel: () => void;
  dbType: string;
  onDbTypeChange: (value: string) => void;
  connection: {
    connectionString: string;
    dbName: string;
    username: string;
    password: string;
  };
  onConnectionChange: (field: string, value: string) => void;
}

export default function OnboardingStage2({
  useOwnDb,
  onDbChange,
  onNext,
  onBack,
  onCancel,
}: Props) {
  return (
    <div className="bg-[#f6f6f9] min-h-screen flex items-center justify-center p-4">
      {/* Main Modal Container */}
      <div className="w-[829px] shadow-lg rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#f6f6f9] border-b border-[#eaeaef] px-8 py-3 flex items-center justify-between h-[64px] rounded-t-lg">
          <span className="text-[#5b616a] font-medium text-xl tracking-[0.5px]">2/3</span>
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
          <h1 className="text-[#32324d] text-[32px] font-semibold text-center mb-6 leading-[40px]">
            Complete your onboarding
          </h1>

          {/* Database Selection Section */}
          <div className="max-w-[408px] mx-auto">
            {/* Question */}
            <div className="flex items-start gap-3 mb-6">
              <div className="w-[19px] h-[19px] rounded-full bg-[#293fcc] flex-shrink-0 mt-1" />
              <p className="text-[#32324d] text-xl font-medium leading-[24px]">
                Do your want to use your own Database?
              </p>
            </div>

            {/* Yes/No Radio Buttons */}
            <div className="flex items-center justify-center gap-16 mb-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="useOwnDb"
                  checked={useOwnDb === true}
                  onChange={() => onDbChange(true)}
                  className="w-[17px] h-[17px] text-[#293fcc] focus:ring-[#293fcc] focus:ring-2"
                />
                <span className="text-[#32324d] text-lg font-normal">Yes</span>
              </label>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="useOwnDb"
                  checked={useOwnDb === false}
                  onChange={() => onDbChange(false)}
                  className="w-[17px] h-[17px] text-[#293fcc] focus:ring-[#293fcc] focus:ring-2"
                />
                <span className="text-[#32324d] text-lg font-normal">No</span>
              </label>
            </div>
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
            >
              Back
            </Button>

            {/* Progress Indicators */}
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-[#293fcc]" />
              <div className="w-4 h-4 rounded-full bg-[#293fcc]" />
              <div className="w-4 h-4 rounded-full border border-gray-300 bg-white" />
            </div>

            {/* Next Button */}
            <Button
              onClick={onNext}
              disabled={useOwnDb === null}
              className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white font-bold px-4 py-2.5 flex items-center gap-2"
            >
              <span className="text-sm">✓</span>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
