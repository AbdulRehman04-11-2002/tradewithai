import React, { useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      // Auto close after 3 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[rgba(93,93,93,0.37)] flex items-center justify-center z-50">
      <div className="bg-white rounded-[4px] shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)] w-[477px] h-[238px] relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-[8px] hover:bg-gray-100"
        >
          <X className="w-6 h-6 text-[#717680]" />
        </button>

        {/* Content */}
        <div className="flex flex-col items-start pt-6 px-6 pb-0 gap-11">
          {/* Success Icon */}
          <div className="bg-[#d1fadf] border-8 border-[#ecfdf3] rounded-[28px] w-12 h-12 flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-[#039855]" />
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-1 w-full">
            <h2 className="font-['Roboto:SemiBold',_sans-serif] font-semibold text-[18px] leading-[28px] text-[#181d27]">
              Request Created Successfully
            </h2>
            <p className="font-['Roboto:Regular',_sans-serif] font-normal text-[14px] leading-[20px] text-[#535862]">
              Your request has been created successfully, you can review it in your requests for updates
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
