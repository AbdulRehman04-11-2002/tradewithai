'use client'

import React, { useState } from 'react';
import { EmailTemplate } from '@/services/interface/email-template/email-template.interface';
import { useEmailTemplates } from '@/services/query/email-template.query';
import { useUpdateEmailTemplate, useCreateEmailTemplate } from '@/services/mutation/email-template.mutation';
import EmailTemplateList from '@/components/email-templates/EmailTemplateList';
import EmailTemplateEditor from '@/components/email-templates/EmailTemplateEditor';
import EmailTemplatePreview from '@/components/email-templates/EmailTemplatePreview';
import CreateTemplateModal from '@/components/email-templates/CreateTemplateModal';

export default function EmailTemplatesPage() {
  const { data: templates, isLoading, error } = useEmailTemplates();
  const updateMutation = useUpdateEmailTemplate();
  const createMutation = useCreateEmailTemplate();
  
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleSelectTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsEditMode(false); // Show preview by default when selecting a template
  };

  const handleEditTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsEditMode(true);
  };

  const handleSaveAndPreview = (updatedTemplate: EmailTemplate) => {
    // Update via API
    updateMutation.mutate({
      id: updatedTemplate.id,
      payload: {
        key: updatedTemplate.key,
        subject: updatedTemplate.subject,
        content: updatedTemplate.content
      }
    });
    
    // Update local state and switch to preview
    setSelectedTemplate(updatedTemplate);
    setIsEditMode(false);
  };

  const handleUpdateKey = (newKey: string) => {
    if (!selectedTemplate) return;
    
    const updatedTemplate = {
      ...selectedTemplate,
      key: newKey
    };
    
    // Update via API
    updateMutation.mutate({
      id: updatedTemplate.id,
      payload: {
        key: newKey,
        subject: updatedTemplate.subject,
        content: updatedTemplate.content
      }
    });
    
    // Update local state
    setSelectedTemplate(updatedTemplate);
  };

  const handleCreateTemplate = (data: { key: string; subject: string; content: string }) => {
    createMutation.mutate({
      key: data.key,
      subject: data.subject,
      content: data.content
    });
    setIsCreateModalOpen(false);
  };

  const handleTemplateDeleted = () => {
    // If the deleted template was selected, clear the selection
    if (selectedTemplate) {
      setSelectedTemplate(null);
      setIsEditMode(false);
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="h-screen flex flex-col overflow-hidden bg-[#f6f6f9]">
        <div className="bg-[#f6f6f9] border-b border-[rgba(0,0,0,0.16)] flex-shrink-0 h-[133px] flex items-center px-[38px]">
          <div>
            <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-[12px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Create Email Templates
            </h1>
            <p className="text-[#666687] text-[16px] leading-[24px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Loading your email templates...
            </p>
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
      <div className="h-screen flex flex-col overflow-hidden bg-[#f6f6f9]">
        <div className="bg-[#f6f6f9] border-b border-[rgba(0,0,0,0.16)] flex-shrink-0 h-[133px] flex items-center px-[38px]">
          <div>
            <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-[12px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Create Email Templates
            </h1>
            <p className="text-[#666687] text-[16px] leading-[24px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Error loading email templates
            </p>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="text-red-500 text-[16px]">Error: {error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#f6f6f9]">
      {/* Header Section */}
      <div className="bg-[#f6f6f9] border-b border-[rgba(0,0,0,0.16)] flex-shrink-0 h-[133px] flex items-center px-[38px]">
        <div>
          <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px] mb-[12px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
            Email Templates
          </h1>
          <p className="text-[#666687] text-[16px] leading-[24px]" style={{ fontFamily: 'Roboto, sans-serif' }}>
            All your email templates are showcased here
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 bg-white rounded-[8px] border border-[#e2e2ea] mx-[14px] my-[20px] overflow-hidden min-h-0">
        {/* Template List */}
        <EmailTemplateList
          templates={templates || []}
          selectedTemplate={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
          onEditTemplate={handleEditTemplate}
          onCreateTemplate={() => setIsCreateModalOpen(true)}
          onTemplateDeleted={handleTemplateDeleted}
        />

        {/* Editor or Preview */}
        {isEditMode ? (
          <EmailTemplateEditor
            template={selectedTemplate}
            onSaveAndPreview={handleSaveAndPreview}
            onUpdateKey={handleUpdateKey}
          />
        ) : (
          <EmailTemplatePreview
            template={selectedTemplate}
          />
        )}
      </div>

      {/* Create Template Modal */}
      <CreateTemplateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateTemplate}
      />
    </div>
  );
}
