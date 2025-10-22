import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { IField } from '@/interfaces/interface';
import { Check, FileText, Radio, ListChecks, Upload } from 'lucide-react';
import SuccessModal from './SuccessModal';

interface FieldPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  fields: IField[];
  templateName: string;
}

const FieldPreviewModal: React.FC<FieldPreviewModalProps> = ({ 
  isOpen, 
  onClose, 
  fields, 
  templateName 
}) => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleCreateRequest = () => {
    // First close the field preview modal
    onClose();
    
    // Then show the success modal after a brief delay to ensure smooth transition
    setTimeout(() => {
      setShowSuccessModal(true);
    }, 100);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    // No need to call onClose() again since we already closed the preview modal
  };
  const renderFieldPreview = (field: IField) => {
    switch (field.type) {
      case 'text':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.name}
            </label>
            <Input 
              type="text" 
              placeholder={`Enter ${field.name.toLowerCase()}`}
              className="w-full"
              disabled
            />
          </div>
        );
      
      case 'radio':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.name}
            </label>
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <label key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <input 
                    type="radio" 
                    name={field.id} 
                    value={option}
                    className="w-4 h-4 text-[#4945ff] focus:ring-[#4945ff]"
                    disabled
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      
      case 'checkbox':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.name}
            </label>
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <label key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <input 
                    type="checkbox" 
                    name={field.id} 
                    value={option}
                    className="w-4 h-4 text-[#4945ff] rounded focus:ring-[#4945ff]"
                    disabled
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      
      case 'upload':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.name}
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">Upload files here</p>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.name}
            </label>
            <Input 
              type="text" 
              placeholder={`Enter ${field.name.toLowerCase()}`}
              className="w-full"
              disabled
            />
          </div>
        );
    }
  };

  const getFieldIcon = (type: string) => {
    switch (type) {
      case 'text':
        return <Input className="w-4 h-4" />;
      case 'radio':
        return <Radio className="w-4 h-4" />;
      case 'checkbox':
        return <ListChecks className="w-4 h-4" />;
      case 'upload':
        return <Upload className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-2xl p-6 rounded-lg shadow-lg bg-white overflow-y-auto max-h-[90vh]">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-bold text-gray-900">
              Preview: {templateName}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Review your form fields before proceeding
            </p>
          </DialogHeader>
          
          <div className="space-y-6">
            {fields.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">No fields added yet</p>
              </div>
            ) : (
              fields.map((field, index) => (
                <div key={field.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center gap-2 mb-3">
                    {getFieldIcon(field.type)}
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {field.type} Field
                    </span>
                    <span className="text-xs text-gray-500">#{index + 1}</span>
                  </div>
                  {renderFieldPreview(field)}
                </div>
              ))
            )}
          </div>

          <DialogFooter className="mt-6 flex justify-end">
            <Button 
              onClick={handleCreateRequest}
              className="bg-[#293fcc] hover:bg-[#293fcc] text-white px-6 py-2 flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Create Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Modal - Rendered independently outside Dialog */}
      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={handleCloseSuccessModal} 
      />
    </>
  );
};

export default FieldPreviewModal;
