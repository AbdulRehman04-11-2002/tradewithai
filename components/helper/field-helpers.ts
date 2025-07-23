import { IField } from '@/interfaces/interface';

export const addField = (type: IField['type'], currentFields: IField[]): IField => {
  const newField: IField = {
    id: `field-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    name: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
    type: type,
    options: type === 'radio' || type === 'checkbox' ? ['Option 1', 'Option 2'] : undefined,
  };
  return newField;
};

export const removeField = (id: string, currentFields: IField[]): IField[] => {
  return currentFields.filter(field => field.id !== id);
};

export const updateFieldName = (
  id: string,
  newName: string,
  currentFields: IField[]
): IField[] => {
  return currentFields.map(field =>
    field.id === id ? { ...field, name: newName } : field
  );
};

export const updateFieldOptions = (
  fieldId: string,
  optionIndex: number,
  newValue: string,
  currentFields: IField[]
): IField[] => {
  return currentFields.map(field => {
    if (field.id === fieldId && field.options) {
      const newOptions = [...field.options];
      newOptions[optionIndex] = newValue;
      return { ...field, options: newOptions };
    }
    return field;
  });
};

export const addOption = (
  fieldId: string,
  currentFields: IField[]
): IField[] => {
  return currentFields.map(field => {
    if (
      field.id === fieldId &&
      (field.type === 'radio' || field.type === 'checkbox')
    ) {
      const newOptions = field.options ? [...field.options, `Option ${field.options.length + 1}`] : [`Option 1`];
      return { ...field, options: newOptions };
    }
    return field;
  });
};

export const removeOption = (
  fieldId: string,
  optionIndex: number,
  currentFields: IField[]
): IField[] => {
  return currentFields.map(field => {
    if (field.id === fieldId && field.options) {
      const newOptions = field.options.filter((_, idx) => idx !== optionIndex);
      return { ...field, options: newOptions };
    }
    return field;
  });
};