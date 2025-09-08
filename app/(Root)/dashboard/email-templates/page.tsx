'use client'

import React, { useState } from 'react';
import { EmailTemplate } from '@/interfaces/emailTemplate';
import { mockEmailTemplates } from '@/data/emailTemplates';
import EmailTemplateList from '@/components/email-templates/EmailTemplateList';
import EmailTemplateEditor from '@/components/email-templates/EmailTemplateEditor';
import EmailTemplatePreview from '@/components/email-templates/EmailTemplatePreview';
import CreateTemplateModal from '@/components/email-templates/CreateTemplateModal';

export default function EmailTemplatesPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>(mockEmailTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleSelectTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setIsEditMode(false); // Show preview by default when selecting a template
  };

  const handleUpdateTemplate = (updatedTemplate: EmailTemplate) => {
    setTemplates(prev => 
      prev.map(template => 
        template.id === updatedTemplate.id 
          ? { ...updatedTemplate, lastEdited: 'Today' }
          : template
      )
    );
    setSelectedTemplate(updatedTemplate);
  };

  const handleEditTemplate = () => {
    setIsEditMode(true);
  };

  const handlePreview = () => {
    setIsEditMode(false);
  };

  const handleCreateTemplate = (templateData: Omit<EmailTemplate, 'id' | 'lastEdited'>) => {
    const newTemplate: EmailTemplate = {
      ...templateData,
      id: Date.now().toString(),
      lastEdited: 'Today'
    };
    
    setTemplates(prev => [newTemplate, ...prev]);
    setSelectedTemplate(newTemplate);
    setIsEditMode(true); // Start in edit mode for new templates
  };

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
          templates={templates}
          selectedTemplate={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
          onCreateTemplate={() => setIsCreateModalOpen(true)}
          onEditTemplate={handleEditTemplate}
        />

        {/* Editor or Preview - Only show one at a time */}
        {isEditMode ? (
          <EmailTemplateEditor
            template={selectedTemplate}
            onUpdateTemplate={handleUpdateTemplate}
            onPreview={handlePreview}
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