import React from 'react';
import { IField } from '@/interfaces/interface';
import TextField from './TextField';
import RadioField from './RadioField';
import CheckboxField from './CheckboxField';
import MultiselectField from './MultiselectField';
import UploadField from './UploadField';

interface FieldRendererProps {
  field: IField;
  value: string | string[] | File | null;
  onChange: (value: string | string[] | File | null) => void;
}

const FieldRenderer: React.FC<FieldRendererProps> = ({ field, value, onChange }) => {
  switch (field.type) {
    case 'text':
      return (
        <TextField 
          field={field} 
          value={typeof value === 'string' ? value : ''} 
          onChange={onChange} 
        />
      );
    
    case 'radio':
      return (
        <RadioField 
          field={field} 
          value={typeof value === 'string' ? value : ''} 
          onChange={onChange} 
        />
      );
    
    case 'checkbox':
      return (
        <CheckboxField 
          field={field} 
          value={Array.isArray(value) ? value : []} 
          onChange={onChange} 
        />
      );
    
    case 'multiselect':
      return (
        <MultiselectField 
          field={field} 
          value={typeof value === 'string' ? value : ''} 
          onChange={onChange} 
        />
      );
    
    case 'upload':
      return (
        <UploadField 
          field={field} 
          value={value instanceof File ? value.name : ''} 
          onChange={onChange} 
        />
      );
    
    default:
      return (
        <TextField 
          field={field} 
          value={typeof value === 'string' ? value : ''} 
          onChange={onChange} 
        />
      );
  }
};

export default FieldRenderer;
