import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Edit, Plus, X, GripVertical, ArrowLeft, Check } from 'lucide-react';
import { FieldsData } from '@/data/mockData';
import LCRequestFormModal from '@/components/forms/templates/request.form'; 
import { IField } from '@/interfaces/interface';

interface TemplateEditorProps {
  template: any;
  onSave: (updatedTemplate: any) => void;
  onBack: () => void;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({ template, onSave, onBack }) => {
  const [entryTitle, setEntryTitle] = React.useState(template.name || '');
  const [fields, setFields] = React.useState<IField[]>(template.fields || FieldsData);
  const [editingFieldId, setEditingFieldId] = React.useState<string | null>(null);
  const [currentEditedFieldName, setCurrentEditedFieldName] = React.useState<string>('');
  const [showLCRequestModal, setShowLCRequestModal] = React.useState(false);

  const handleAddField = () => {
    const newFieldId = `new-field-${Date.now()}`;
    setFields([...fields, { id: newFieldId, name: 'New Field' }]);
    setEditingFieldId(newFieldId);
    setCurrentEditedFieldName('New Field');
  };

  const handleRemoveField = (id: string) => {
    setFields(fields.filter(field => field.id !== id));
  };

  const handleEditField = (id: string, currentName: string) => {
    setEditingFieldId(id);
    setCurrentEditedFieldName(currentName);
  };

  const handleSaveFieldEdit = (id: string) => {
    setFields(fields.map(field =>
      field.id === id ? { ...field, name: currentEditedFieldName } : field
    ));
    setEditingFieldId(null);
    setCurrentEditedFieldName('');
  };

  const handleSave = () => {
    onSave({ ...template, name: entryTitle, fields });
  };

  const handleContinue = () => {
    setShowLCRequestModal(true); 
  };

  const handleLCRequestSubmit = (data: any) => {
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
          <div className="flex justify-between items-center">
            <h3 className="text-md font-semibold text-gray-800">Form Builder</h3>
            <Button variant="outline" className="flex items-center text-blue-600 border-blue-600">
              <Edit className="w-4 h-4 mr-2" /> Edit the fields
            </Button>
          </div>
          <p className="text-xs text-gray-500 mb-4">Drag & drop the fields to build the layout</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg shadow border border-gray-300">
            {fields.map((field: IField) => (
              <div key={field.id} className="flex items-center bg-white border border-gray-200 rounded-md p-3 shadow-sm">
                <GripVertical className="w-5 h-5 text-gray-400 cursor-grab mr-2" />
                {editingFieldId === field.id ? (
                  <Input
                    type="text"
                    value={currentEditedFieldName}
                    onChange={(e) => setCurrentEditedFieldName(e.target.value)}
                    onBlur={() => handleSaveFieldEdit(field.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSaveFieldEdit(field.id);
                      }
                    }}
                    className="flex-1 h-8 px-2 py-1 border border-blue-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    autoFocus
                  />
                ) : (
                  <span className="flex-1 text-gray-800">{field.name}</span>
                )}
                {editingFieldId === field.id ? (
                  <Check className="w-4 h-4 text-green-500 cursor-pointer ml-2" onClick={() => handleSaveFieldEdit(field.id)} />
                ) : (
                  <Edit className="w-4 h-4 text-gray-500 cursor-pointer ml-2" onClick={() => handleEditField(field.id, field.name)} />
                )}
                <X className="w-4 h-4 text-gray-500 cursor-pointer ml-2" onClick={() => handleRemoveField(field.id)} />
              </div>
            ))}
            <div className="sm:col-span-2 flex justify-center mt-4">
              <Button variant="outline" onClick={handleAddField} className="flex items-center w-[80%] bg-blue-100 hover:text-blue-400 text-blue-800 border-blue-600 font-bold text-lg">
                <Plus className="w-4 h-4 mr-2" /> Insert another field
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleContinue} className="bg-blue-700 hover:bg-blue-700 text-lg text-white px-10 py-6">
            <Check className="w-6 h-6 mr-0" /> Continue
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
