import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, GripVertical, Plus, Radio, Upload, ListChecks, X, Pencil, FileText } from 'lucide-react';
import FieldPreviewModal from './FieldPreviewModal';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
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
import { useCreateTemplate, useUpdateTemplate } from '@/services/mutation/template.mutation';
import { createTemplatePayload, updateTemplatePayload } from '@/utils/templateHelpers';
import { useForm, Resolver, Control } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { templateFormSchema, TemplateFormData } from '@/components/forms/templates/template.validation';


interface TemplateEditorProps {
  template?: ITemplate;
  onSave: (updatedTemplate: ITemplate) => void;
  isCreatingNew?: boolean;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({ template, onSave, isCreatingNew = false }) => {
  // API mutations
  const createTemplateMutation = useCreateTemplate();
  const updateTemplateMutation = useUpdateTemplate();

  // React Hook Form setup
  const form = useForm<TemplateFormData>({
    resolver: yupResolver(templateFormSchema) as Resolver<TemplateFormData>,
    mode: 'onChange',
    defaultValues: {
      name: template?.name || '',
      description: template?.description || '',
      fields: template?.fields?.map(field => ({
        id: field.id,
        name: field.name,
        type: 'text' as const,
        options: []
      })) || []
    }
  });

  const { control, handleSubmit, watch, setValue, formState: { isValid } } = form;
  const watchedFields = watch('fields');
  const watchedName = watch('name');
  const [showPreviewModal, setShowPreviewModal] = React.useState(false);
  const [editingFieldId, setEditingFieldId] = React.useState<string | null>(null);
  const [currentEditedFieldName, setCurrentEditedFieldName] = React.useState<string>('');

  // Field management functions using React Hook Form
  const handleAddField = (type: IField['type']) => {
    const newField = addField(type);
    const currentFields = watchedFields || [];
    setValue('fields', [...currentFields, newField], { shouldValidate: true });
  };

  const handleRemoveField = (id: string) => {
    const currentFields = watchedFields || [];
    const updatedFields = removeField(id, currentFields);
    setValue('fields', updatedFields, { shouldValidate: true });
  };

  const handleEditField = (id: string, currentName: string) => {
    setEditingFieldId(id);
    setCurrentEditedFieldName(currentName);
  };

  const handleSaveFieldEdit = (id: string) => {
    const currentFields = watchedFields || [];
    const updatedFields = updateFieldName(id, currentEditedFieldName, currentFields);
    setValue('fields', updatedFields, { shouldValidate: true });
    setEditingFieldId(null);
    setCurrentEditedFieldName('');
  };

  const handleOptionChange = (fieldId: string, optionIndex: number, newValue: string) => {
    const currentFields = watchedFields || [];
    const updatedFields = updateFieldOptions(fieldId, optionIndex, newValue, currentFields);
    setValue('fields', updatedFields, { shouldValidate: true });
  };

  const handleAddOption = (fieldId: string) => {
    const currentFields = watchedFields || [];
    const updatedFields = addOption(fieldId, currentFields);
    setValue('fields', updatedFields, { shouldValidate: true });
  };

  const handleRemoveOption = (fieldId: string, optionIndex: number) => {
    const currentFields = watchedFields || [];
    const updatedFields = removeOption(fieldId, optionIndex, currentFields);
    setValue('fields', updatedFields, { shouldValidate: true });
  };

  // Helper function to create template object for UI
  const createUITemplate = (apiData: { id?: string; name: string; description?: string }, formData: TemplateFormData): ITemplate => ({
    id: apiData.id || `custom-${Date.now()}`,
    name: apiData.name,
    type: 'custom',
    fields: formData.fields, // Use form data
    description: apiData.description || '',
    icon: FileText,
    bgColor: 'bg-white',
    iconColor: 'text-gray-700'
  });

  // Form submission handler
  const onSubmit = async (data: TemplateFormData) => {
    if (isCreatingNew) {
      const payload = createTemplatePayload(data.name, data.fields);
      const apiData = await createTemplateMutation.mutateAsync(payload);
      const newTemplate = createUITemplate(apiData, data);
      onSave(newTemplate);
    } else if (template) {
      const payload = updateTemplatePayload(data.name, data.description || template.description, data.fields);
      const apiData = await updateTemplateMutation.mutateAsync({
        id: template.id,
        payload
      });
      const updatedTemplate = createUITemplate(apiData, data);
      onSave(updatedTemplate);
    }
  };

  const handleContinue = () => {
    setShowPreviewModal(true);
  };


  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Header Section */}
          <div className="bg-[#f6f6f9] px-14 py-2">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <h1 className="font-['Roboto:Bold',_sans-serif] font-bold text-[32px] leading-[40px] text-[#32324d] mb-0">
                  {isCreatingNew ? 'Create Form' : `Template 1 (${template?.name || 'LC Confirmation'})`}
                </h1>
              </div>
              <Button 
                type="submit"
                disabled={createTemplateMutation.isPending || updateTemplateMutation.isPending || !isValid}
                className="bg-[#293fcc] hover:bg-[#293fcc] text-white flex items-center gap-2 px-4 py-2 rounded-[4px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Check className="w-3 h-3" />
                <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[14px] leading-[16px]">
                  {(createTemplateMutation.isPending || updateTemplateMutation.isPending) ? 'Saving...' : 'Save'}
                </span>
              </Button>
            </div>
          </div>

      {/* Main Content */}
      <div className="px-14 py-4">
        <div className="bg-white border border-[#eaeaef] rounded-[4px] p-8">
          {/* Form Name Section - Only show when creating new */}
          {isCreatingNew && (
            <div className="mb-8">
              <h2 className="font-['Roboto:SemiBold',_sans-serif] font-semibold text-[20px] leading-[40px] text-[#32324d] mb-8">
                Form Name
              </h2>
            </div>
          )}

          {/* Entry Title and LC Type Fields - Only show when creating new */}
          {isCreatingNew && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <FormField
                control={control as Control<TemplateFormData>}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                      Entry title
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="w-full h-[41px] px-4 py-2 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687]"
                        placeholder="Title"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />
              
              <div className="space-y-1">
                <label className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d]">
                  Lc Type
                </label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full h-[41px] px-4 py-2 border border-[#dcdce4] rounded-[4px] text-[14px] leading-[20px] text-[#666687] justify-between bg-white hover:bg-white"
                    >
                      <span>Select LC Type</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
          </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    <DropdownMenuItem onClick={() => console.log('LC Confirmation')}>
                      LC Confirmation
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => console.log('LC Discounting')}>
                      LC Discounting
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => console.log('LC Confirmation & Discounting')}>
                      LC Confirmation & Discounting
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
        </div>
          )}

          {/* Divider - Only show when creating new */}
          {isCreatingNew && <div className="border-t border-[#eaeaef] mb-8" />}

          {/* Existing Entry Title Section - Only show when editing existing */}
          {!isCreatingNew && (
            <div className="mb-8">
              <h2 className="font-['Roboto:SemiBold',_sans-serif] font-semibold text-[20px] leading-[40px] text-[#32324d] mb-8">
                Edit Template
              </h2>

        <div className="mb-8">
                <FormField
                  control={control as Control<TemplateFormData>}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#32324d] mb-2">
                        Entry title
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Title"
                          className="w-1/2 h-12 px-4 rounded-[4px] border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                      <p className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#666687] mt-1">
                        Set the display field of your entry
                      </p>
                    </FormItem>
                  )}
                />
              </div>

              <hr className="border-[#eaeaef] mb-8" />
        </div>
          )}

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px] text-[#32324d]">
                  Form Builder
                </h3>
                <p className="font-['Roboto:Regular',_sans-serif] font-normal text-[12px] leading-[16px] text-[#666687]">
                  Drag & drop the fields to build the layout
                </p>
              </div>
              <Button 
                variant="outline" 
                className="bg-[rgba(41,63,204,0.14)] border border-[#d9d8ff] text-[#293fcc] hover:bg-[rgba(41,63,204,0.2)] flex items-center gap-2 px-4 py-2 rounded-[4px]"
              >
                <Pencil className="w-3 h-3" />
                <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px]">Edit the fields</span>
              </Button>
          </div>

            <div className="border border-[#c0c0cf] border-dashed rounded-[4px] p-4 bg-gray-50 min-h-[400px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {watchedFields?.map((field: IField) => (
              <div
                key={field.id}
                    className={`relative bg-[#f6f6f9] border border-[#eaeaef] rounded-[4px] p-3 ${
                      field.type === 'upload' ? 'min-h-[122px]' : 'min-h-[74px]'
                    }`}
              >
                    <GripVertical className="absolute left-[10px] top-[16px] w-3 h-3 text-gray-400" />
                    <div className="absolute left-[32px] top-0 bottom-0 w-px bg-[#dcdce4]" />
                    <div className="ml-[45px] mr-[60px]" data-field-container>
                <FieldRenderer
                  field={field}
                  isEditing={editingFieldId === field.id}
                  currentEditedFieldName={currentEditedFieldName}
                  onNameChange={(e) => setCurrentEditedFieldName(e.target.value)}
                  onSaveNameEdit={() => handleSaveFieldEdit(field.id)}
                  onEditName={() => {
                    handleEditField(field.id, field.name);
                  }}
                  onOptionChange={(index, value) => handleOptionChange(field.id, index, value)}
                  onAddOption={() => handleAddOption(field.id)}
                  onRemoveOption={(index) => handleRemoveOption(field.id, index)}
                />
                    </div>
                    <Pencil className="absolute right-[34px] top-[11px] w-2.5 h-2.5 text-gray-500 cursor-pointer" onClick={() => handleEditField(field.id, field.name)} />
                    <X className="absolute right-[12px] top-[11px] w-2.5 h-2.5 text-gray-500 cursor-pointer" onClick={() => handleRemoveField(field.id)} />
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center mt-6">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="bg-[rgba(41,63,204,0.14)] border border-[#d9d8ff] text-[#293fcc] hover:bg-[rgba(41,63,204,0.2)] flex items-center gap-2 px-4 py-2 rounded-[4px]"
                    >
                      <Plus className="w-3 h-3" />
                      <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[12px] leading-[16px]">Insert another field</span>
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
            <Button 
              type="button"
              onClick={handleContinue} 
              className="bg-[#293fcc] hover:bg-[#293fcc] text-white flex items-center gap-2 px-4 py-2 rounded-[4px]"
            >
              <Check className="w-3 h-3" />
              <span className="font-['Roboto:Bold',_sans-serif] font-bold text-[14px] leading-[16px]">Continue</span>
          </Button>
          </div>
        </div>
      </div>

          <FieldPreviewModal
            isOpen={showPreviewModal}
            onClose={() => setShowPreviewModal(false)}
            fields={watchedFields || []}
            templateName={watchedName || template?.name || 'New Template'}
          />
        </form>
      </Form>
    </div>
  );
};

export default TemplateEditor;