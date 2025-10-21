import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INDUSTRY_OPTIONS } from "@/utils/onboardingConstants";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onNext: () => void;
  onCancel: () => void;
}

export default function OnboardingStage1({ value, onChange, onNext, onCancel }: Props) {
  return (
    <div className="bg-[#f6f6f9] min-h-screen flex items-center justify-center p-4">
      {/* Main Modal Container */}
      <div className="w-[829px] shadow-lg rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#f6f6f9] border-b border-[#eaeaef] px-8 py-3 flex items-center justify-between h-[64px] rounded-t-lg">
          <span className="text-[#5b616a] font-medium text-xl tracking-[0.5px]">1/3</span>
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

          {/* Form Section */}
          <div className="max-w-[543px] mx-auto">
            {/* Label */}
            <label className="block text-[#32324d] text-xl font-medium mb-2">
              Enter Industry Type
              <span className="text-[#d02b20] font-bold ml-1">*</span>
            </label>
            
            {/* Description */}
            <p className="text-[#32324d] text-base mb-6">
              Your industry helps us configure the right tools for you.
            </p>

            {/* Industry Select */}
            <div className="mb-6">
              <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="w-[543px] h-12 border border-[rgba(128,128,128,0.39)] rounded bg-white text-left">
                  <SelectValue placeholder="Select Industry Type" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRY_OPTIONS.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f6f6f9] border-t border-[#eaeaef] px-5 py-4 h-[68px] rounded-b-lg">
          <div className="flex items-center justify-between">
            {/* Cancel Button */}
            <Button
              variant="outline"
              onClick={onCancel}
              className="border border-[#dcdce4] bg-white text-[#32324d] font-bold px-4 py-2.5 hover:bg-gray-50"
            >
              Cancel
            </Button>

            {/* Progress Indicators */}
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-[#293fcc]" />
              <div className="w-4 h-4 rounded-full border border-gray-300 bg-white" />
              <div className="w-4 h-4 rounded-full border border-gray-300 bg-white" />
            </div>

            {/* Next Button */}
            <Button
              onClick={onNext}
              disabled={!value}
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
