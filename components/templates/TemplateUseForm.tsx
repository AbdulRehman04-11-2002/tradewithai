import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Pencil } from 'lucide-react';
import { ITemplate } from '@/interfaces/interface';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SuccessModal from './SuccessModal';

interface TemplateUseFormProps {
  template: ITemplate;
  onBack: () => void;
  onClose: () => void;
  onCreateRequest: (formData: any) => void;
}

const TemplateUseForm: React.FC<TemplateUseFormProps> = ({ 
  template, 
  onBack, 
  onClose, 
  onCreateRequest 
}) => {
  const [formData, setFormData] = useState({
    lcType: '',
    bankName: '',
    country: '',
    city: '',
    phone: '',
    address: '',
    poc: '',
    swiftCode: '',
    dateCreated: '',
    designation: ''
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCreateRequest = () => {
    onCreateRequest(formData);
    setShowSuccessModal(true);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    // Close the form and go back to template selection
    onClose();
  };

  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      {/* Main Content */}
      <div className="px-14 pb-8">
        {/* Title Section */}
        <div className="mb-8">
          <h1 className="font-['Roboto:Bold',_sans-serif] font-bold text-[32px] leading-[40px] text-[#32324d] mb-2">
            Template 1 (LC Confirmation)
          </h1>
          <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold text-[20px] leading-[40px] text-[#32324d]">
            Use this template
          </p>
        </div>

        <div className="flex gap-8">
          {/* Main Form */}
          <div className="flex-1">
            <div className="bg-white border border-[#eaeaef] rounded-[4px] p-8">
              {/* Form Fields Grid */}
              <div className="grid grid-cols-2 gap-6">
                {/* LC Type */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    LC Type
                  </label>
                  <Input
                    type="text"
                    value={formData.lcType}
                    onChange={(e) => handleInputChange('lcType', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* Bank Name */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Bank Name
                  </label>
                  <Input
                    type="text"
                    value={formData.bankName}
                    onChange={(e) => handleInputChange('bankName', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* Country */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Country
                  </label>
                  <Input
                    type="text"
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* City */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    City
                  </label>
                  <Input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* Address */}
                <div className="space-y-1 col-span-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Address
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Placeholder"
                    rows={3}
                    className="w-full px-4 py-3 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687] resize-none"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Phone
                  </label>
                  <Input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* POC */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    POC
                  </label>
                  <Input
                    type="text"
                    value={formData.poc}
                    onChange={(e) => handleInputChange('poc', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* Swift Code */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Swift Code
                  </label>
                  <Input
                    type="text"
                    value={formData.swiftCode}
                    onChange={(e) => handleInputChange('swiftCode', e.target.value)}
                    placeholder="Placeholder"
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* Date Created */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Date Created
                  </label>
                  <Input
                    type="date"
                    value={formData.dateCreated}
                    onChange={(e) => handleInputChange('dateCreated', e.target.value)}
                    className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                  />
                </div>

                {/* Designation */}
                <div className="space-y-1">
                  <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                    Designation
                  </label>
                  <Select value={formData.designation} onValueChange={(value) => handleInputChange('designation', value)}>
                    <SelectTrigger className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="officer">Officer</SelectItem>
                      <SelectItem value="director">Director</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Create Request Button */}
              <div className="flex justify-end mt-8">
                <Button 
                  onClick={handleCreateRequest}
                  className="bg-[#293fcc] hover:bg-[#293fcc] text-white flex items-center gap-2 px-4 py-2 rounded-[4px] h-[46px]"
                >
                  <Plus className="w-3 h-3" />
                  <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[14px] leading-[16px]">
                    Create Request
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-[232px] space-y-2">
            {/* Status */}
            <div className="bg-[#eaf5ff] border border-[#b8e1ff] rounded-[4px] p-4 flex items-center gap-2">
              <Pencil className="w-4 h-4 text-[#006096]" />
              <span className="font-['Roboto:Regular',_sans-serif] font-normal text-[14px] leading-[20px] text-[#006096]">
                Edit
              </span>
            </div>

            {/* Information Card */}
            <div className="bg-white border border-[#eaeaef] rounded-[4px] p-4 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-['Roboto:Bold',_sans-serif] font-bold text-[11px] leading-[16px] text-[#666687] uppercase">
                    Information
                  </h3>
                </div>
                <div className="border-t border-[#eaeaef] mb-4"></div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px] text-[#32324d] mb-2">
                    Review stage
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px] text-[#32324d]">
                      Last update
                    </span>
                    <span className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#666687]">
                      now
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px] text-[#32324d]">
                      By
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px] text-[#32324d]">
                      Created
                    </span>
                    <span className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#666687]">
                      3 days ago
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px] text-[#32324d]">
                      By
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button 
                variant="outline"
                className="w-full bg-[rgba(41,63,204,0.14)] border border-[#d9d8ff] text-[#293fcc] hover:bg-[rgba(41,63,204,0.2)] flex items-center gap-2 px-4 py-2 rounded-[4px] h-[32px]"
              >
                <Plus className="w-3 h-3" />
                <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px]">
                  Add an entry
                </span>
              </Button>

              <Button 
                variant="outline"
                className="w-full bg-[#fcecea] border border-[#f5c0b8] text-[#d02b20] hover:bg-[#fcecea] flex items-center gap-2 px-4 py-2 rounded-[4px] h-[32px]"
              >
                <Trash2 className="w-3 h-3" />
                <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px]">
                  Delete this entry
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={handleCloseSuccessModal} 
      />
    </div>
  );
};

export default TemplateUseForm;
