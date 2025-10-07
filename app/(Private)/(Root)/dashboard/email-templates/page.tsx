'use client'

import React, { useState } from 'react';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';
import { useEmailTemplates } from '@/services/query/email-template.query';
import { useCreateEmailTemplate, useUpdateEmailTemplate, useDeleteEmailTemplate } from '@/services/mutation/email-template.mutation';
import EmailTemplateList from '@/components/email-templates/EmailTemplateList';
import EmailTemplateEditor from '@/components/email-templates/EmailTemplateEditor';
import EmailTemplatePreview from '@/components/email-templates/EmailTemplatePreview';
import CreateTemplateModal from '@/components/email-templates/CreateTemplateModal';

export default function EmailTemplatesPage() {
  const { data: templates, isLoading, error } = useEmailTemplates();
  const createMutation = useCreateEmailTemplate();
  const updateMutation = useUpdateEmailTemplate();
  const deleteMutation = useDeleteEmailTemplate();
  
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleSelectTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsEditMode(false); // Show preview by default when selecting a template
  };

  const handleUpdateTemplate = (updatedTemplate: EmailTemplate) => {
    // The mutation will handle the API call and cache update
    updateMutation.mutate({
      id: updatedTemplate.id,
      payload: {
        key: updatedTemplate.key,
        subject: updatedTemplate.subject,
        content: updatedTemplate.content
      }
    });
    setSelectedTemplate(updatedTemplate);
  };

  const handleEditTemplate = () => {
    setIsEditMode(true);
  };

  const handlePreview = () => {
    setIsEditMode(false);
  };

  const handleCreateTemplate = (templateData: { name: string; subject: string; content: string }) => {
    // Convert the form data to API format
    createMutation.mutate({
      key: templateData.name.toLowerCase().replace(/\s+/g, '-'),
      subject: templateData.subject,
      content: templateData.content
    });
    
    // Close modal
    setIsCreateModalOpen(false);
  };

  const handleDeleteTemplate = (templateId: string) => {
    if (confirm('Are you sure you want to delete this template?')) {
      deleteMutation.mutate(templateId);
      // Clear selection if deleted template was selected
      if (selectedTemplate?.id === templateId) {
        setSelectedTemplate(null);
        setIsEditMode(false);
      }
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="h-screen flex flex-col overflow-hidden">
        <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.16)] flex-shrink-0">
          <div className="flex items-center justify-between p-6">
            <div>
              <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-1">
                Email Templates
              </h1>
              <p className="text-[#666687] text-base">
                Loading your email templates...
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="text-[#666687] text-[16px]">Loading...</div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="h-screen flex flex-col overflow-hidden">
        <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.16)] flex-shrink-0">
          <div className="flex items-center justify-between p-6">
            <div>
              <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-1">
                Email Templates
              </h1>
              <p className="text-[#666687] text-base">
                Error loading email templates
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="text-red-500 text-[16px]">Error: {error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header Section */}
      <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.16)] flex-shrink-0">
        <div className="flex items-center justify-between p-6">
          <div>
            <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-1">
              Email Templates
            </h1>
            <p className="text-[#666687] text-base">
              All your email templates are showcased here 
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 bg-white rounded-[8px] border border-[#e2e2ea] mx-6 my-6 overflow-hidden min-h-0">
        {/* Template List */}
        <EmailTemplateList
          templates={templates || []}
          selectedTemplate={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
          onCreateTemplate={() => setIsCreateModalOpen(true)}
          onEditTemplate={handleEditTemplate}
          onDeleteTemplate={handleDeleteTemplate}
        />

        {/* Editor or Preview - Only show one at a time */}
        {isEditMode ? (
          <EmailTemplateEditor
            template={selectedTemplate}
            onUpdateTemplate={handleUpdateTemplate}
            onPreview={handlePreview}
            isUpdating={updateMutation.isPending}
          />
        ) : (
          <EmailTemplatePreview
            template={selectedTemplate}
            isVisible={true}
          />
        )}
      </div>

      {/* Create Template Modal */}
      <CreateTemplateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateTemplate={handleCreateTemplate}
      />
    </div>
  );
}