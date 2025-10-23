import React from 'react';
import { Input } from "@/components/ui/input";
import { IField } from '@/interfaces/interface';

interface TextFieldProps {
  field: IField;
  value: string;
  onChange: (value: string) => void;
}

const TextField: React.FC<TextFieldProps> = ({ value, onChange }) => {
  return (
    <Input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Enter value"
      className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
    />
  );
};

export default TextField;
