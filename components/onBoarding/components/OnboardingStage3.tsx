import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DNS_TYPES, DNS_PROVIDERS } from "@/utils/onboardingConstants";

interface Props {
  domain: string;
  onDomainChange: (value: string) => void;
  dnsType: string;
  onDnsTypeChange: (value: string) => void;
  dnsName: string;
  onDnsNameChange: (value: string) => void;
  dnsPointsTo: string;
  onDnsPointsToChange: (value: string) => void;
  dnsProviders: string[];
  onDnsProviderChange: (provider: string) => void;
  onNext: () => void;
  onBack: () => void;
  onCancel: () => void;
  verifying: boolean;
  progress: number;
}

export default function OnboardingStage3({
  domain,
  onDomainChange,
  dnsType,
  onDnsTypeChange,
  dnsName,
  onDnsNameChange,
  dnsPointsTo,
  onDnsPointsToChange,
  dnsProviders: selectedProviders,
  onDnsProviderChange,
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
          <span className="text-[#5b616a] font-medium text-xl tracking-[0.5px]">3/3</span>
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
              <h2 className="text-[#32324d] text-xl font-medium mb-6" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>Resend Configuration</h2>
            </div>

            {/* Domain Input */}
            <div className="mb-6">
              <label className="block text-[#32324d] text-base font-medium mb-2" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                Domain:
              </label>
              <Input
                value={domain}
                onChange={(e) => onDomainChange(e.target.value)}
                placeholder="Enter your domain"
                className="w-full h-[46px] border border-[#eaeaea] rounded-lg px-3 py-4 text-base"
              />
            </div>

            {/* DNS Record Section */}
            <div className="mb-6">
              <label className="block text-[#32324d] text-base font-medium mb-2" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                DNS Record:
              </label>
              
              {/* DNS Type and Name Row */}
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <label className="block text-[#32324d] text-xs font-bold mb-1" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
                    Select Type
                  </label>
                  <Select value={dnsType} onValueChange={onDnsTypeChange}>
                    <SelectTrigger className="w-full h-[40px] border border-[#dcdce4] rounded bg-white">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {DNS_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Name and Points to Row */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[#32324d] text-xs font-bold mb-1" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
                    Name
                  </label>
                  <Input
                    value={dnsName}
                    onChange={(e) => onDnsNameChange(e.target.value)}
                    placeholder=""
                    className="w-full h-[40px] border border-[#dcdce4] rounded bg-white"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[#32324d] text-xs font-bold mb-1" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>
                    Points to
                  </label>
                  <Input
                    value={dnsPointsTo}
                    onChange={(e) => onDnsPointsToChange(e.target.value)}
                    placeholder=""
                    className="w-full h-[40px] border border-[#dcdce4] rounded bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Help Text */}
            <div className="text-center mb-6">
              <p className="text-[#32324d] text-base font-semibold mb-2" style={{ fontFamily: 'Roboto', fontWeight: 600 }}>
                We can help you add these to your DNS
              </p>
            </div>

            {/* DNS Provider Section */}
            <div className="mb-6">
              <label className="block text-[#32324d] text-base font-medium mb-4" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                DNS Provider:
              </label>
              
              {/* DNS Provider Checkboxes */}
              <div className="grid grid-cols-3 gap-4">
                {DNS_PROVIDERS.map((provider) => (
                  <label key={provider} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProviders.includes(provider)}
                      onChange={() => onDnsProviderChange(provider)}
                      className="w-5 h-5 rounded border border-[#c0c0cf] bg-white checked:bg-[#293fcc] checked:border-[#293fcc] focus:ring-[#293fcc] focus:ring-2"
                    />
                    <span className="text-[#32324d] text-sm font-medium" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                      {provider}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* View Guide Link */}
            <div className="text-center mb-6">
              <a href="#" className="text-[#293fcc] text-base font-normal no-underline hover:text-[#293fcc]/80" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
                View Guide
              </a>
            </div>

            {/* I have Added Button */}
            <div className="text-center">
              <Button
                onClick={onNext}
                className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white font-bold px-4 py-2.5 h-10 flex items-center gap-2 mx-auto"
                style={{ fontFamily: 'Roboto', fontWeight: 700 }}
              >
                <span className="text-sm">✓</span>
                I have Added
              </Button>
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

            {/* Next Button */}
            <Button
              onClick={onNext}
              className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white font-bold px-4 py-2.5 flex items-center gap-2"
              style={{ fontFamily: 'Roboto', fontWeight: 700 }}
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
