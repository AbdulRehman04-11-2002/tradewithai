import React from "react";
import { IoCloseOutline, IoShieldCheckmarkOutline   } from "react-icons/io5";
import { GiSandsOfTime } from "react-icons/gi";
import { FaCheck } from "react-icons/fa6";
import Link from "next/link";

interface Props {
  domain: string;
  progress: number;
}

export default function CompleteStage({ domain, progress }: Props) {
  const isComplete = progress >= 100; 
  const displayProgress = Math.min(progress, 100);

  return (
    <div className="bg-white rounded-xl shadow-lg w-full max-w-xl mx-auto flex flex-col max-h-[90vh]">
      <div className="w-full flex bg-[#F6F6F9] shadow items-center justify-between px-6 py-2 rounded-t-xl">
        <span className="text-gray-500 font-medium text-lg">3/3</span>
        <button className="text-gray-400 hover:text-gray-600 text-xl" aria-label="Close">
          <IoCloseOutline />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-8">
        <h2 className="text-center text-3xl font-bold text-[#2C3152] mb-2">Complete your onboarding</h2>
        <div className="mb-8">
          <label className="block text-xl font-semibold text-[#23263B] mb-6 text-center">Resend Configuration</label>
          <div className="mb-6">
            <label className="block text-base font-medium text-[#23263B] mb-2">Domain:</label>
            <input type="text" value={domain} readOnly placeholder="YourDomain.com" className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-gray-100 text-gray-400 focus:border-[#293FCC] focus:ring-1 focus:ring-[#293FCC] transition duration-200 mb-2 text-lg" />
          </div>

          <div className="flex flex-col items-center mt-8 mb-4">
            <div className="w-full max-w-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-4">
                  <span className={`flex items-center justify-center rounded-full ${isComplete ? "bg-green-600" : "border border-blue-500"} w-10 h-10`}>
                    {isComplete ? (
                      <FaCheck  className="text-white text-3xl" />
                    ) : (
                      <GiSandsOfTime className="text-blue-500 text-3xl animate-spin" />
                    )}
                  </span>
                  <span>
                    <span className="text-2xl font-bold text-[#23263B]">{displayProgress}%</span>
                    <span className="ml-2 text-gray-500 font-medium">{isComplete ? "Completed" : "Verifying..."}</span>
                  </span>
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-3 bg-blue-600" style={{ width: `${displayProgress}%` }} />
              </div>
            </div>
            <p className="mt-4 text-gray-700 flex items-center gap-2">
              {isComplete ? (
                <IoShieldCheckmarkOutline className="text-xl font-semibold" />
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" className="inline-block animate-spin text-blue-600">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="60 40" />
                </svg>
              )}
              {isComplete ? "Congratulations your domain has been added!" : "Verifying your domain....."}
            </p>
          </div>

          {isComplete && (
            <div className="mt-6">
              <label className="block text-base font-medium text-[#23263B] mb-2">Sender Prefix</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="eg.info@yourdomain.com"
                  className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:border-[#293FCC] focus:ring-1 focus:ring-[#293FCC] transition duration-200"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">Optional</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between p-6 border-t border-gray-200 rounded-b-xl">
        <button type="button" className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 font-medium">Back</button>
        <div className="flex-1 flex justify-center">
          <div className="flex gap-4">
            <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
            <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
            <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
          </div>
        </div>
        <Link href='/dashboard'>
          <button
            type="button"
            className={`px-2 py-2 rounded-lg text-white font-semibold flex items-center gap-2 ${isComplete ? 'bg-[#293FCC] hover:bg-blue-700' : 'bg-[#293FCC] opacity-60 cursor-not-allowed'}`}
            disabled={!isComplete}
          >
            <span className="text-lg">✓</span> {isComplete ? "Let's Explore Tredora" : "Next"}
          </button>
        </Link>
      </div>
    </div>
  );
}
