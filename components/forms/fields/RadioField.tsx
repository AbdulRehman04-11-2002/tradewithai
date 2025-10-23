import React from 'react';
import { IField } from '@/interfaces/interface';

interface RadioFieldProps {
  field: IField;
  value: string;
  onChange: (value: string) => void;
}

const RadioField: React.FC<RadioFieldProps> = ({ field, value, onChange }) => {
  return (
    <div className="space-y-2">
      {field.options?.map((option, index) => (
        <label key={index} className="flex items-center gap-2 text-[14px] text-[#32324d] cursor-pointer">
          <input 
            type="radio" 
            name={field.id} 
            value={option}
            checked={value === option}
            onChange={(e) => onChange(e.target.value)}
            className="w-[20px] h-[20px] text-[#4945ff] focus:ring-[#4945ff] focus:ring-2" 
          />
          <span className="text-body">{option}</span>
        </label>
      ))}
    </div>
  );
};

export default RadioField;
