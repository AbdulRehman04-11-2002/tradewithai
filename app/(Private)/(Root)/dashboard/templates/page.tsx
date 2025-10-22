'use client'

import React, { useState } from 'react';
import TemplateSelectionGrid from '@/components/templates/TemplateSelectionGrid';
import TemplateDisplayer from '@/components/templates/TemplateDisplayer';
import TemplateEditor from '@/components/templates/TemplateEditor';
import AIGenerationModal from '@/components/templates/AIGenerationModal';
import { ITemplate } from '@/interfaces/interface';

export default function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<ITemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [showAIGenerationModal, setShowAIGenerationModal] = useState(false);

  const handleSelectTemplate = (template: ITemplate) => {
    if (template.type === 'predefined') {
      setSelectedTemplate(template);
      setIsEditing(false);
    } else if (template.type === 'ai') {
      setShowAIGenerationModal(true);
    } else if (template.type === 'custom') {
      setIsCreatingNew(true);
    } else {
      console.log(`Functionality for ${template.name} (type: ${template.type}) will be implemented here.`);
    }
  };

  const handleEditTemplate = (template: ITemplate) => {
    setSelectedTemplate(template);
    setIsEditing(true);
  };

  const handleBackToDisplayer = () => {
    setIsEditing(false);
  };

  const handleCloseDisplayer = () => {
    setSelectedTemplate(null);
    setIsEditing(false);
  };

  const handleSaveTemplate = (updatedTemplate: ITemplate) => {
    console.log("Saving template:", updatedTemplate);
    setIsEditing(false);
    setSelectedTemplate(null);
  };

  const handleBackFromCreating = () => {
    setIsCreatingNew(false);
  };

  const handleSaveCustomTemplate = (template: ITemplate) => {
    console.log("Saving custom template:", template);
    setIsCreatingNew(false);
  };

  const handleStartAIGeneration = () => {
    console.log("Starting AI generation...");
    setShowAIGenerationModal(false);
  };

  if (isCreatingNew) {
    return (
      <div className="p-6">
        <TemplateEditor
          onSave={handleSaveCustomTemplate}
          onBack={handleBackFromCreating}
          isCreatingNew={true}
        />
      </div>
    );
  }

  if (isEditing && selectedTemplate) {
    return (
      <div className="p-6">
        <TemplateEditor
          template={selectedTemplate}
          onSave={handleSaveTemplate}
          onBack={handleBackToDisplayer}
        />
      </div>
    );
  }

  if (selectedTemplate && selectedTemplate.type === 'predefined') {
    return (
      <div className="p-8">
        <TemplateDisplayer
          template={selectedTemplate}
          onEditTemplate={handleEditTemplate}
          onBack={handleCloseDisplayer}
          onClose={handleCloseDisplayer}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      <TemplateSelectionGrid onSelectTemplate={handleSelectTemplate} />

      <AIGenerationModal
        isOpen={showAIGenerationModal}
        onClose={() => setShowAIGenerationModal(false)}
        onStartGenerating={handleStartAIGeneration}
      />
    </div>
  );
}
