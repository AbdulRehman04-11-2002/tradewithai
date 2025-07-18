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
  const [showAIGenerationModal, setShowAIGenerationModal] = useState(false);

  const handleSelectTemplate = (template: ITemplate) => {
    if (template.type === 'predefined') {
      setSelectedTemplate(template);
      setIsEditing(false);
    } else if (template.type === 'ai') {
      setShowAIGenerationModal(true);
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

  const handleStartAIGeneration = () => {
    console.log("Starting AI generation...");
    setShowAIGenerationModal(false);
  };

  if (isEditing && selectedTemplate) {
    return (
      <div className="p-6 bg-gray-100 min-h-screen">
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
      <div className="p-8 bg-gray-100 min-h-screen">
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
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="mb-6">
        <h1 className="text-4xl font-semibold mb-1 text-gray-900">Templates</h1>
        <p className="text-gray-600">Customize your template of your required product</p>
      </div>
      <TemplateSelectionGrid onSelectTemplate={handleSelectTemplate} />

      <AIGenerationModal
        isOpen={showAIGenerationModal}
        onClose={() => setShowAIGenerationModal(false)}
        onStartGenerating={handleStartAIGeneration}
      />
    </div>
  );
}
