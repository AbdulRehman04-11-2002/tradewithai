import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, ArrowLeft, GripVertical, Plus, Radio, Upload, ListChecks, X } from 'lucide-react';
import LCRequestFormModal from '@/components/forms/templates/request.form';
import { RequestFormValues } from '@/components/forms/templates/requestForm.validation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { IField, ITemplate } from '@/interfaces/interface';
import {
  addField,
  removeField,
  updateFieldName,
  updateFieldOptions,
  addOption,
  removeOption
} from '@/components/helper/field-helpers';
import FieldRenderer from '@/components/helper/field-renderer';

const FieldsData: IField[] = [
  { id: 'field-1', name: 'LC Type', type: 'text' },
  { id: 'field-2', name: 'Bank Name', type: 'text' },
  { id: 'field-3', name: 'Bank Country', type: 'text' },
  { id: 'field-4', name: 'Bank City', type: 'text' },
  { id: 'field-5', name: 'Port of Shipment', type: 'text' },
  { id: 'field-6', name: 'Port of Dispatch', type: 'text' },
  { id: 'field-7', name: 'LC Issued Date', type: 'text' },
  { id: 'field-8', name: 'Expected Date Add Confirmation', type: 'text' },
  { id: 'field-9', name: 'Attach document or draft', type: 'upload' },
];

interface TemplateEditorProps {
  template: ITemplate;
  onSave: (updatedTemplate: ITemplate) => void;
  onBack: () => void;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({ template, onSave, onBack }) => {
  const [entryTitle, setEntryTitle] = React.useState(template.name || '');
  const [fields, setFields] = React.useState<IField[]>(
    template.fields?.map(field => ({
      id: field.id,
      name: field.name,
      type: 'text' as const
    })) || FieldsData
  );
  const [editingFieldId, setEditingFieldId] = React.useState<string | null>(null);
  const [currentEditedFieldName, setCurrentEditedFieldName] = React.useState<string>('');
  const [showLCRequestModal, setShowLCRequestModal] = React.useState(false);

  const handleAddField = (type: IField['type']) => {
    const newField = addField(type);
    setFields([...fields, newField]);
    setEditingFieldId(newField.id);
    setCurrentEditedFieldName(newField.name);
  };

  const handleRemoveField = (id: string) => {
    setFields(removeField(id, fields));
  };

  const handleEditField = (id: string, currentName: string) => {
    setEditingFieldId(id);
    setCurrentEditedFieldName(currentName);
  };

  const handleSaveFieldEdit = (id: string) => {
    setFields(updateFieldName(id, currentEditedFieldName, fields));
    setEditingFieldId(null);
    setCurrentEditedFieldName('');
  };

  const handleOptionChange = (fieldId: string, optionIndex: number, newValue: string) => {
    setFields(updateFieldOptions(fieldId, optionIndex, newValue, fields));
  };

  const handleAddOption = (fieldId: string) => {
    setFields(addOption(fieldId, fields));
  };

  const handleRemoveOption = (fieldId: string, optionIndex: number) => {
    setFields(removeOption(fieldId, optionIndex, fields));
  };

  const handleSave = () => {
    onSave({ ...template, name: entryTitle, fields });
  };

  const handleContinue = () => {
    setShowLCRequestModal(true);
  };

  const handleLCRequestSubmit = (data: RequestFormValues) => {
    console.log("LC Request Form Data:", data);
  };

  return (
    <div className="bg-gray-100 w-full p-2 relative">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-3xl font-bold text-gray-900">Template 1 (LC Confirmation)</h2>
        <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white flex items-center">
          <Save className="w-4 h-4 mr-2" /> Save
        </Button>
      </div>

      <div className='rounded-xl shadow-lg bg-white p-4'>
        <div className="flex items-center mb-6">
          <Button variant="ghost" onClick={onBack} className="text-gray-700 text-lg hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <span className='text-2xl font-semibold'>Edit Template</span>
        </div>

        <div className="mb-8">
          <h3 className="text-md font-semibold text-gray-800 mb-2">Entry title</h3>
          <Input
            type="text"
            placeholder="Title"
            value={entryTitle}
            onChange={(e) => setEntryTitle(e.target.value)}
            className="w-100 h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
          />
          <p className="text-xs text-gray-500 mt-1">Set the display field of your entry</p>
        </div>
        <hr className='mb-4'/>
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-md font-semibold text-gray-800">Form Builder</h3>
          </div>
          <p className="text-xs text-gray-500 mb-4">Drag & drop the fields to build the layout</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg shadow border border-gray-300">
            {fields.map((field: IField) => (
              <div
                key={field.id}
                className="flex items-start bg-white border border-gray-200 rounded-md p-3 shadow-sm"
              >
                <GripVertical className="w-5 h-5 text-gray-400 mt-1 mr-2 flex-shrink-0" />
                <FieldRenderer
                  field={field}
                  isEditing={editingFieldId === field.id}
                  currentEditedFieldName={currentEditedFieldName}
                  onNameChange={(e) => setCurrentEditedFieldName(e.target.value)}
                  onSaveNameEdit={() => handleSaveFieldEdit(field.id)}
                  onEditName={() => handleEditField(field.id, field.name)}
                  onOptionChange={(index, value) => handleOptionChange(field.id, index, value)}
                  onAddOption={() => handleAddOption(field.id)}
                  onRemoveOption={(index) => handleRemoveOption(field.id, index)}
                />
                <X className="w-4 h-4 text-gray-500 cursor-pointer ml-2 mt-1 flex-shrink-0" onClick={() => handleRemoveField(field.id)} />
              </div>
            ))}
            <div className="sm:col-span-2 flex justify-center mt-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center w-[80%] bg-blue-100 hover:text-blue-400 text-blue-800 border-blue-600 font-bold text-lg">
                    <Plus className="w-4 h-4 mr-2" /> Insert another field
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuItem onClick={() => handleAddField('text')}>
                    <Input className="mr-2 h-4 w-4" /> Text Field
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleAddField('radio')}>
                    <Radio className="mr-2 h-4 w-4" /> Radio Button
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleAddField('checkbox')}>
                    <ListChecks className="mr-2 h-4 w-4" /> Checkbox
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleAddField('upload')}>
                    <Upload className="mr-2 h-4 w-4" /> Upload Field
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleContinue} className="bg-blue-700 hover:bg-blue-700 text-lg text-white px-10 py-6">
            Continue
          </Button>
        </div>
      </div>

      <LCRequestFormModal
        isOpen={showLCRequestModal}
        onClose={() => setShowLCRequestModal(false)}
        onSubmit={handleLCRequestSubmit}
      />
    </div>
  );
};

export default TemplateEditor;