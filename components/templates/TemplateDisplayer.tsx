import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from 'lucide-react';
import Image from 'next/image';
import { ITemplate } from '@/interfaces/interface';
import TemplateUseForm from './TemplateUseForm';
import SuccessModal from './SuccessModal';
import { 
  getTemplateFeatures, 
  getTemplateDescription, 
  getTemplateTitle, 
  getTemplateKeyFeaturesTitle,
  getTemplatePreviewImage 
} from '@/components/helper/template-helpers';
import { useUpdateTemplate } from '@/services/mutation/template.mutation';
import { updateTemplatePayload } from '@/utils/templateHelpers';

interface TemplateDisplayerProps {
  template: ITemplate;
  onEditTemplate: (template: ITemplate) => void;
  onBack: () => void;
  onClose: () => void;
}

const TemplateDisplayer: React.FC<TemplateDisplayerProps> = ({ template, onEditTemplate, onBack, onClose }) => {
  const [showUseForm, setShowUseForm] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  // API mutation
  const updateTemplateMutation = useUpdateTemplate();

  // Get template data from helpers
  const templateType = template.templateType || 'lc-confirmation';
  const features = getTemplateFeatures(templateType);
  const description = getTemplateDescription(templateType);
  const title = getTemplateTitle(templateType);
  const keyFeaturesTitle = getTemplateKeyFeaturesTitle(templateType);
  const previewImage = getTemplatePreviewImage(templateType, template.previewImage);

  const handleUseTemplate = () => {
    setShowUseForm(true);
  };

  // const handleBackFromUseForm = () => {
  //   setShowUseForm(false);
  // };

  const handleCreateRequest = async () => {
    // Update template payload using the same pattern as TemplateEditor
    const templatePayload = updateTemplatePayload(
      `${template.name} - Request`,
      template.description,
      template.fields || []
    );

    // Call API to update template (which represents the request)
    await updateTemplateMutation.mutateAsync({
      id: template.id,
      payload: templatePayload
    });
    
    // Show success modal
    setShowSuccessModal(true);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    // Close the form and go back to template selection
    onClose();
  };

  // Show the use form when "Use this" is clicked
  if (showUseForm) {
    return (
      <TemplateUseForm
        template={template}
        onClose={onClose}
        onCreateRequest={handleCreateRequest}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg w-full p-8 relative">
      <div className="flex justify-center items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
      </div>
      
      <div className='rounded-2xl shadow w-[92%] items-center justify-center ml-10'>
      <div className="flex justify-between items-center mb-6 w-full  bg-[#F6F6F9] shadow h-[40px] ">
        <Button variant="ghost" onClick={onBack} className="text-gray-700 hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 mr-2" /> LC Confirmation Preview
        </Button>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="relative w-full h-60 lg:h-auto overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center">
          <Image
            src={previewImage}
            alt="Template Preview"
            width={400}
            height={300}
            className="w-full h-full object-contain"
            onError={(e) => {
              // Fallback to a simple div if image fails to load
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
        <div>
          <p className="text-gray-700 mb-4">
            {description}
          </p>
          <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
            <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
            {keyFeaturesTitle}
          </h4>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {features.map((feature) => (
              <li key={feature.id}>{feature.description}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-end space-x-4 mb-4 w-full bg-[#F6F6F9] mt-2">
        <Button variant="outline" onClick={onBack} className="px-6 py-2 mt-2">
          Cancel
        </Button>
        <Button onClick={() => onEditTemplate(template)} className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2">
          Edit template
        </Button>
        <Button 
          onClick={handleUseTemplate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 mt-2 mb-4 mr-2"
        >
          Use this
        </Button>
      </div>
    </div>

    {/* Success Modal */}
    {showSuccessModal && (
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleCloseSuccessModal}
      />
    )}
    </div>
  );
};

export default TemplateDisplayer;
