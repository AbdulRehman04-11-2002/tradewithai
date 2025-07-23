import React from 'react';
import { Input } from "@/components/ui/input";
import { Check, Edit, Plus, X } from 'lucide-react';
import { IField } from '@/interfaces/interface';
import UploadField from '@/components/helper/upload-file';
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

  const renderFieldInput = () => {
    switch (field.type) {
      case 'text':
        return (
          <Input
            type="text"
            value={isEditing ? currentEditedFieldName : field.name}
            onChange={onNameChange}
            onBlur={onSaveNameEdit}
            onKeyDown={handleKeyDown}
            className="flex-1 h-8 px-2 py-1 border border-blue-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            autoFocus={isEditing}
            readOnly={!isEditing}
          />
        );
      case 'radio':
      case 'checkbox':
        return (
          <div className="flex flex-col gap-2 flex-1">
            <Input
              type="text"
              value={isEditing ? currentEditedFieldName : field.name}
              onChange={onNameChange}
              onBlur={onSaveNameEdit}
              onKeyDown={handleKeyDown}
              className="mb-2 h-8 px-2 py-1 border border-blue-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              autoFocus={isEditing}
              readOnly={!isEditing}
            />
            {isEditing ? (
              field.options?.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={option}
                    onChange={(e) => onOptionChange(index, e.target.value)}
                    className="flex-1 h-7 px-2 py-1 border border-gray-300 rounded-md"
                  />
                  <X className="w-4 h-4 text-red-500 cursor-pointer" onClick={() => onRemoveOption(index)} />
                </div>
              ))
            ) : (
              field.options?.map((option, index) => (
                <label key={index} className="flex items-center gap-1 text-gray-800">
                  {field.type === 'radio' && <input type="radio" name={field.id} value={option} className="form-radio text-blue-600" />}
                  {field.type === 'checkbox' && <input type="checkbox" name={field.id} value={option} className="form-checkbox text-blue-600 rounded" />}
                  <span>{option}</span>
                </label>
              ))
            )}
            {isEditing && (field.type === 'radio' || field.type === 'checkbox') && (
              <Button
                variant="outline"
                size="sm"
                onClick={onAddOption}
                className="mt-2 flex items-center justify-center text-blue-600 border-blue-600"
              >
                <Plus className="w-3 h-3 mr-1" /> Add Option
              </Button>
            )}
          </div>
        );
      case 'upload':
        return <UploadField fieldName={isEditing ? currentEditedFieldName : field.name} />;
      default:
        return <span className="flex-1 text-gray-800">{field.name} (Unknown Type)</span>;
    }
  };

  return (
    <>
      {renderFieldInput()}
      {isEditing ? (
        <Check className="w-4 h-4 text-green-500 cursor-pointer ml-2" onClick={onSaveNameEdit} />
      ) : (
        <Edit className="w-4 h-4 text-gray-500 cursor-pointer ml-2" onClick={onEditName} />
      )}
    </>
  );
};

export default FieldRenderer;