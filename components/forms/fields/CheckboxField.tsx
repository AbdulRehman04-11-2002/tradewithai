import React from 'react';
import { IField } from '@/interfaces/interface';

interface CheckboxFieldProps {
  field: IField;
  value: string[];
  onChange: (value: string[]) => void;
}

const CheckboxField: React.FC<CheckboxFieldProps> = ({ field, value, onChange }) => {
  const handleCheckboxChange = (option: string, checked: boolean) => {
    if (checked) {
      onChange([...value, option]);
    } else {
      onChange(value.filter(v => v !== option));
    }
  };

  return (
    <div className="space-y-2">
      {field.options?.map((option, index) => (
        <label key={index} className="flex items-center gap-2 text-[14px] text-[#32324d] cursor-pointer">
          <input 
            type="checkbox" 
            name={field.id} 
            value={option}
            checked={value.includes(option)}
            onChange={(e) => handleCheckboxChange(option, e.target.checked)}
            className="w-[20px] h-[20px] text-[#4945ff] rounded-[4px] focus:ring-[#4945ff] focus:ring-2" 
          />
          <span className="text-body">{option}</span>
        </label>
      ))}
    </div>
  );
};

export default CheckboxField;
