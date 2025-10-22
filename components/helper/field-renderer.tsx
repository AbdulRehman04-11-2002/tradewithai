import React from 'react';
import { Input } from "@/components/ui/input";
import { Check, Pencil, Plus, X } from 'lucide-react';
import { IField } from '@/interfaces/interface';
import UploadFile from '@/components/helper/upload-file';
import { Button } from '@/components/ui/button';

interface FieldRendererProps {
  field: IField;
  isEditing: boolean;
  currentEditedFieldName: string;
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSaveNameEdit: () => void;
  onEditName: () => void;
  onOptionChange: (index: number, value: string) => void;
  onAddOption: () => void;
  onRemoveOption: (index: number) => void;
}

const FieldRenderer: React.FC<FieldRendererProps> = ({
  field,
  isEditing,
  currentEditedFieldName,
  onNameChange,
  onSaveNameEdit,
  onEditName,
  onOptionChange,
  onAddOption,
  onRemoveOption,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSaveNameEdit();
    }
  };

  const handleFieldNameBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // Only save if the focus is moving outside the field container
    const relatedTarget = e.relatedTarget as HTMLElement;
    const fieldContainer = e.currentTarget.closest('[data-field-container]');
    
    if (!fieldContainer || !fieldContainer.contains(relatedTarget)) {
      onSaveNameEdit();
    }
  };

  const renderFieldInput = () => {
    switch (field.type) {
      case 'text':
        return (
          <div className="font-['Roboto:Regular',_sans-serif] font-normal text-[14px] leading-[20px] text-[#32324d]">
            {isEditing ? (
              <Input
                type="text"
                value={currentEditedFieldName}
                onChange={onNameChange}
                onBlur={onSaveNameEdit}
                onKeyDown={handleKeyDown}
                className="w-full h-6 px-2 py-1 border border-transparent bg-transparent focus:outline-none focus:ring-0 text-[14px] leading-[20px] text-[#32324d]"
                autoFocus={true}
              />
            ) : (
              <span>{field.name}</span>
            )}
          </div>
        );
      case 'radio':
      case 'checkbox':
        return (
          <div className="w-full">
            {/* Field Name */}
            <div className="font-['Roboto:Regular',_sans-serif] font-normal text-[14px] leading-[20px] text-[#32324d] mb-3">
              {isEditing ? (
                <Input
                  type="text"
                  value={currentEditedFieldName}
                  onChange={onNameChange}
                  onBlur={handleFieldNameBlur}
                  onKeyDown={handleKeyDown}
                  className="w-full h-6 px-2 py-1 border border-transparent bg-transparent focus:outline-none focus:ring-0 text-[14px] leading-[20px] text-[#32324d]"
                  autoFocus={true}
                />
              ) : (
                <span>{field.name}</span>
              )}
            </div>
            
            {/* Options */}
            <div className="space-y-2">
              {isEditing ? (
                field.options?.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={option}
                      onChange={(e) => onOptionChange(index, e.target.value)}
                      className="flex-1 h-6 px-2 py-1 border border-gray-300 rounded text-[12px]"
                    />
                    <X className="w-3 h-3 text-red-500 cursor-pointer hover:text-red-700" onClick={() => onRemoveOption(index)} />
                  </div>
                ))
              ) : (
                field.options?.map((option, index) => (
                  <label key={index} className="flex items-center gap-2 text-[14px] text-[#32324d] cursor-pointer">
                    {field.type === 'radio' && (
                      <input 
                        type="radio" 
                        name={field.id} 
                        value={option} 
                        className="w-[20px] h-[20px] text-[#4945ff] focus:ring-[#4945ff] focus:ring-2" 
                      />
                    )}
                    {field.type === 'checkbox' && (
                      <input 
                        type="checkbox" 
                        name={field.id} 
                        value={option} 
                        className="w-[20px] h-[20px] text-[#4945ff] rounded-[4px] focus:ring-[#4945ff] focus:ring-2" 
                      />
                    )}
                    <span className="font-['Roboto:Regular',_sans-serif] font-normal leading-[20px]">{option}</span>
                  </label>
                ))
              )}
            </div>
            
            {/* Add Option Button */}
            {isEditing && (field.type === 'radio' || field.type === 'checkbox') && (
              <Button
                variant="outline"
                size="sm"
                onClick={onAddOption}
                className="mt-3 h-6 px-2 text-[10px] text-[#293fcc] border-[#293fcc] hover:bg-[#293fcc] hover:text-white"
              >
                <Plus className="w-2 h-2 mr-1" /> Add Option
              </Button>
            )}
          </div>
        );
      case 'upload':
        return <UploadFile fieldName={isEditing ? currentEditedFieldName : field.name} />;
      default:
        return <span className="flex-1 text-gray-800">{field.name} (Unknown Type)</span>;
    }
  };

  return (
    <div className="w-full">
      {renderFieldInput()}
    </div>
  );
};

export default FieldRenderer;