import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IField } from '@/interfaces/interface';

interface MultiselectFieldProps {
  field: IField;
  value: string;
  onChange: (value: string) => void;
}

const MultiselectField: React.FC<MultiselectFieldProps> = ({ field, value, onChange }) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-[40px] px-4 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]">
        <SelectValue placeholder="Select option" />
      </SelectTrigger>
      <SelectContent>
        {field.options?.map((option, index) => (
          <SelectItem key={index} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default MultiselectField;
