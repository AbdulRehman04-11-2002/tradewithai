import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onNext: () => void;
  onCancel: () => void;
}

export default function OnboardingStage1({ value, onChange, onNext, onCancel }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg w-full max-w-xl mx-auto p-8 relative">
    <div className="absolute top-0 left-0 w-full flex bg-[#F6F6F9] shadow items-center justify-between px-6" style={{ height: "36px" }}>
      <span className="text-gray-500 font-medium text-lg">1/3</span>
      <button onClick={onCancel}>
        <IoCloseOutline className="text-xl"/>
      </button>
    </div>
      <h2 className="text-center text-2xl font-bold text-gray-800 mb-2 mt-4">Complete your onboarding</h2>
      <div className="mb-6 text-center">
        <label htmlFor="industry" className="block text-lg font-medium text-gray-700 mb-2">Enter Industry Type<span className="text-red-500">*</span></label>
        <p className="text-gray-500 text-sm mb-4">Your industry helps us configure the right tools for you.</p>
        <input
          id="industry"
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 mb-2"
          placeholder="Industry type"
        />
      </div>
      <div className="flex items-center justify-between mt-10 px-2">
        <button
          type="button"
          className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 font-medium"
          onClick={onCancel}
        >
          Cancel
        </button>
        <div className="flex-1 flex justify-center">
          <div className="flex gap-4">
        <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
        <span className="w-4 h-4 rounded-full bg-white border border-gray-300" />
        <span className="w-4 h-4 rounded-full bg-white border border-gray-300" />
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
