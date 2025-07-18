import React from "react";
import { IoCloseOutline } from "react-icons/io5";

interface Props {
  domain: string;
  onDomainChange: (val: string) => void;
  dnsType: string;
  onDnsTypeChange: (val: string) => void;
  dnsName: string;
  onDnsNameChange: (val: string) => void;
  dnsPointsTo: string;
  onDnsPointsToChange: (val: string) => void;
  dnsProviders: string[];
  onDnsProviderChange: (provider: string) => void;
  onNext: () => void;
  onBack: () => void;
  onCancel: () => void;
  verifying: boolean;
  progress: number;
}

const providerList = ["Godaddy", "hostinger", "Namecheap", "Bluehost", "Porkbun", "Other"];

export default function OnboardingStage3({ domain, onDomainChange, dnsType, onDnsTypeChange, dnsName, onDnsNameChange, dnsPointsTo, onDnsPointsToChange, dnsProviders, onDnsProviderChange, onNext, onBack, onCancel, verifying, progress }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg w-full max-w-xl mx-auto flex flex-col max-h-[90vh]">
      <div className="w-full flex bg-[#F6F6F9] shadow items-center justify-between px-6 py-2 rounded-t-xl">
        <span className="text-gray-500 font-medium text-lg">3/3</span>
        <button onClick={onCancel}>
          <IoCloseOutline className="text-xl"/>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-8">
        <h2 className="text-center text-3xl font-bold text-[#2C3152] mb-2">Complete your onboarding</h2>
        <div className="mb-8">
          <label className="block text-xl font-semibold text-[#23263B] mb-6 text-center">Resend Configuration</label>
          <div className="mb-6">
            <label className="block text-base font-medium text-[#23263B] mb-2">Domain:</label>
            <input type="text" value={domain} onChange={e => onDomainChange(e.target.value)} placeholder="YourDomain.com" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:border-[#293FCC] focus:ring-1 focus:ring-[#293FCC] transition duration-200 mb-2 text-lg" />
          </div>
          <div className="mb-6">
            <label className="block text-base font-medium text-[#23263B] mb-2">DNS Record:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
              <div>
                <label className="block text-sm text-[#23263B] mb-1">Select Type</label>
                <select value={dnsType} onChange={e => onDnsTypeChange(e.target.value)} className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:border-[#293FCC] focus:ring-1 focus:ring-[#293FCC] transition duration-200">
                  <option value="">Type</option>
                  <option value="A">A</option>
                  <option value="CNAME">CNAME</option>
                  <option value="TXT">TXT</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#23263B] mb-1">Name</label>
                  <input type="text" value={dnsName} onChange={e => onDnsNameChange(e.target.value)} placeholder="Name" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:border-[#293FCC] focus:ring-1 focus:ring-[#293FCC] transition duration-200" />
                </div>
                <div>
                  <label className="block text-sm text-[#23263B] mb-1">Points to</label>
                  <input type="text" value={dnsPointsTo} onChange={e => onDnsPointsToChange(e.target.value)} placeholder="Points to" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:border-[#293FCC] focus:ring-1 focus:ring-[#293FCC] transition duration-200" />
                </div>
              </div>
            </div>
          </div>
          <div className="mb-6 text-center">
            <span className="block text-base font-semibold text-[#23263B] mb-2">We can help you add these to your DNS</span>
          </div>
          <div className="mb-6">
            <label className="block text-base font-medium text-[#23263B] mb-2">DNS Provider:</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-2">
              {providerList.map(provider => (
                <label key={provider} className="flex items-center gap-2 cursor-pointer text-lg">
                  <input type="checkbox" checked={dnsProviders.includes(provider)} onChange={() => onDnsProviderChange(provider)} className="accent-[#293FCC] w-5 h-5" /> {provider}
                </label>
              ))}
            </div>
            <a href="#" className="text-[#293FCC] hover:underline text-base font-medium block mt-2">View Guide</a>
          </div>
          <div className="mb-6">
            <button type="button"
              className="w-full px-6 py-3 rounded-lg bg-[#293FCC] hover:bg-[#001D6C] text-white font-semibold text-lg flex items-center justify-center gap-2"
              onClick={onNext}
            >
              <span className="text-xl">✓</span> I have Added
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between p-6 border-t border-gray-200 rounded-b-xl">
        <button type="button"
          className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 font-medium"
          onClick={onBack}>Back</button>
        <div className="flex-1 flex justify-center">
          <div className="flex gap-4">
        <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
        <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
            <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
          </div>
        </div>
        <button
          type="button"
          className="px-6 py-2 rounded-lg bg-[#293FCC] hover:bg-blue-700 text-white font-semibold flex items-center gap-2"
          onClick={onNext}
        >
          <span className="text-lg">✓</span> Next
        </button>
      </div>
    </div>
  );
}
