import React from 'react';
import { IField } from '@/interfaces/interface';

interface UploadFieldProps {
  field: IField;
  value: string;
  onChange: (value: string) => void;
}

const UploadField: React.FC<UploadFieldProps> = ({ field, value, onChange }) => {
  return (
    <div className="border-2 border-dashed border-[#dcdce4] rounded-[4px] p-4 text-center">
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onChange(file.name);
          }
        }}
        className="hidden"
        id={`upload-${field.id}`}
      />
      <label 
        htmlFor={`upload-${field.id}`}
        className="cursor-pointer text-[14px] text-[#666687]"
      >
        Click to upload file
      </label>
      {value && (
        <p className="text-[12px] text-[#666687] mt-2">
          Selected: {value}
        </p>
      )}
    </div>
  );
};

export default UploadField;
