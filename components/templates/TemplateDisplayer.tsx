import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from 'lucide-react';
import Image from 'next/image';
import { ITemplate } from '@/interfaces/interface';
import TemplateUseForm from './TemplateUseForm';

interface TemplateDisplayerProps {
  template: ITemplate;
  onEditTemplate: (template: ITemplate) => void;
  onBack: () => void;
  onClose: () => void;
}

const TemplateDisplayer: React.FC<TemplateDisplayerProps> = ({ template, onEditTemplate, onBack, onClose }) => {
  const [showUseForm, setShowUseForm] = useState(false);

  const previewImage = template.previewImage || '/assets/template-placeholder.svg';

  const features = [
    'Pre-defined structure for LC details, parties, and timelines',
    'Dynamic fields for applicant, beneficiary, and issuing bank info',
    'Built-in validation for SWIFT codes and LC numbers',
    'Customizable expiry, issue dates, and currency settings',
    'End-to-end encrypted data handling',
  ];

  const handleUseTemplate = () => {
    setShowUseForm(true);
  };

  const handleBackFromUseForm = () => {
    setShowUseForm(false);
  };

  const handleCreateRequest = (formData: any) => {
    console.log('Creating request with data:', formData);
    // Here you would typically make an API call to create the request
    // Don't close the form immediately - let the modal handle the closing
  };

  // Show the use form when "Use this" is clicked
  if (showUseForm) {
    return (
      <TemplateUseForm
        template={template}
        onBack={handleBackFromUseForm}
        onClose={onClose}
        onCreateRequest={handleCreateRequest}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg w-full p-8 relative">
      <div className="flex justify-center items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Template 1</h2>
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
            A pre-configured template to confirm Letters of Credit between applicant, issuing bank, and beneficiary—designed for speed, accuracy, and compliance.
          </p>
          <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
            <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
            LC Confirmation Template ~ Key Features
          </h4>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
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
    </div>
  );
};

export default TemplateDisplayer;
