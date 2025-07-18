import React from "react";
import { IoCloseOutline } from "react-icons/io5";

interface Props {
  useOwnDb: boolean | null;
  onDbChange: (val: boolean) => void;
  onNext: () => void;
  onBack: () => void;
  onCancel: () => void;
  dbType: string;
  onDbTypeChange: (val: string) => void;
  connection: {
    connectionString: string;
    dbName: string;
    username: string;
    password: string;
  };
  onConnectionChange: (field: string, val: string) => void;
}

export default function OnboardingStage2({ useOwnDb, onDbChange, onNext, onBack, onCancel, dbType, onDbTypeChange, connection, onConnectionChange }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg w-full max-w-xl mx-auto p-8 relative">
     <div className="absolute top-0 left-0 w-full flex bg-[#F6F6F9] shadow items-center justify-between px-6" style={{ height: "36px" }}>
          <span className="text-gray-500 font-medium text-lg">2/3</span>
          <button onClick={onCancel}>
            <IoCloseOutline className="text-xl"/>
          </button>
        </div>
      <h2 className="text-center text-2xl font-bold text-gray-800 mb-2 mt-4">Complete your onboarding</h2>
      <div className="mb-6">
        <div className="mb-6">
          <label className="block text-lg font-medium text-gray-700 mb-2">Do your want to use your own Database?</label>
          <div className="flex gap-8 justify-center mb-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={useOwnDb === true} onChange={() => onDbChange(true)} className="accent-blue-700" /> Yes
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={useOwnDb === false} onChange={() => onDbChange(false)} className="accent-blue-700" /> No
            </label>
          </div>
        </div>
        {useOwnDb && (
          <>
            <div className="mb-6">
              <label className="block text-lg font-medium text-gray-700 mb-2">Select your Database Type</label>
              <div className="flex gap-8 justify-center mb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" checked={dbType === 'MongoDb'} onChange={() => onDbTypeChange('MongoDb')} className="accent-blue-700" /> MongoDb
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" checked={dbType === 'Postgress'} onChange={() => onDbTypeChange('Postgress')} className="accent-blue-700" /> Postgress
                </label>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-lg font-medium text-gray-700 mb-2">Enter Connection details</label>
              <div className="grid grid-cols-2 gap-4 mb-2">
                <input type="text" value={connection.connectionString} onChange={e => onConnectionChange('connectionString', e.target.value)} placeholder="Connection String" className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200" />
                <input type="text" value={connection.dbName} onChange={e => onConnectionChange('dbName', e.target.value)} placeholder="Database Name" className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200" />
                <input type="text" value={connection.username} onChange={e => onConnectionChange('username', e.target.value)} placeholder="Username" className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200" />
                <input type="password" value={connection.password} onChange={e => onConnectionChange('password', e.target.value)} placeholder="Password" className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200" />
              </div>
              <p className="text-yellow-700 text-sm mt-2 flex items-center gap-1"><span role="img" aria-label="lock">🔒</span> Your data is end-to-end encrypted for maximum security.</p>
            </div>
          </>
        )}
      </div>
      <div className="flex items-center justify-between mt-10 px-2">
        <button type="button" 
          className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 font-medium"
         onClick={onBack}>Back</button>
        <div className="flex-1 flex justify-center">
          <div className="flex gap-4">
        <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
        <span className="w-4 h-4 rounded-full bg-[#001D6C] border border-gray-300" />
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
