import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Pencil } from 'lucide-react';
import { ITemplate, IField } from '@/interfaces/interface';
import SuccessModal from './SuccessModal';
import { getTemplateTitle, getDefaultTemplateFields } from '@/components/helper/template-helpers';
import { FieldRenderer } from '@/components/forms/fields';

interface TemplateUseFormProps {
  template: ITemplate;
  onClose: () => void;
  onCreateRequest: (formData: Record<string, string | string[] | File | null>) => void;
}

const TemplateUseForm: React.FC<TemplateUseFormProps> = ({ 
  template,
  onClose, 
  onCreateRequest 
}) => {
  const [formData, setFormData] = useState<Record<string, string | string[] | File | null>>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (field: string, value: string | string[] | File | null) => {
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
          <h1 className="text-display mb-2">
            {getTemplateTitle(template.templateType || 'lc-confirmation')}
          </h1>
          <p className="text-heading-2">
            Use this template
          </p>
        </div>

        <div className="flex gap-8">
          {/* Main Form */}
          <div className="flex-1">
            <div className="bg-white border border-[#eaeaef] rounded-[4px] p-8">
              {/* Form Fields Grid */}
              <div className="grid grid-cols-2 gap-6">
                {(template.fields && template.fields.length > 0 
                  ? template.fields 
                  : getDefaultTemplateFields(template.templateType || 'lc-confirmation')
                ).map((field: IField) => (
                  <div key={field.id} className="space-y-1">
                    <label className="text-label">
                      {field.name}
                    </label>
                    <FieldRenderer 
                      field={field} 
                      value={formData[field.id]} 
                      onChange={(value) => handleInputChange(field.id, value)} 
                    />
                  </div>
                ))}
              </div>

              {/* Create Request Button */}
              <div className="flex justify-end mt-8">
                <Button 
                  onClick={handleCreateRequest}
                  className="bg-[#293fcc] hover:bg-[#293fcc] text-white flex items-center gap-2 px-4 py-2 rounded-[4px] h-[46px]"
                >
                  <Plus className="w-3 h-3" />
                  <span className="text-button">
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
              <span className="text-body text-success">
                Edit
              </span>
            </div>

            {/* Information Card */}
            <div className="bg-white border border-[#eaeaef] rounded-[4px] p-4 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-caption">
                    Information
                  </h3>
                </div>
                <div className="border-t border-[#eaeaef] mb-4"></div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-body-small mb-2">
                    Review stage
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-body-small">
                      Last update
                    </span>
                    <span className="text-body-small text-muted">
                      now
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body-small">
                      By
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-body-small">
                      Created
                    </span>
                    <span className="text-body-small text-muted">
                      3 days ago
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body-small">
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
                <span className="text-button-small">
                  Add an entry
                </span>
              </Button>

              <Button 
                variant="outline"
                className="w-full bg-[#fcecea] border border-[#f5c0b8] text-[#d02b20] hover:bg-[#fcecea] flex items-center gap-2 px-4 py-2 rounded-[4px] h-[32px]"
              >
                <Trash2 className="w-3 h-3" />
                <span className="text-button-small">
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
