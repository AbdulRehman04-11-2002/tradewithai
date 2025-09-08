'use client'

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { EmailTemplate } from '@/interfaces/emailTemplate';

interface CreateTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTemplate: (template: Omit<EmailTemplate, 'id' | 'lastEdited'>) => void;
  editingTemplate?: EmailTemplate | null;
}

export default function CreateTemplateModal({
  isOpen,
  onClose,
  onCreateTemplate,
  editingTemplate
}: CreateTemplateModalProps) {
  const [formData, setFormData] = useState({
    name: editingTemplate?.name || '',
    subject: editingTemplate?.subject || '',
    content: editingTemplate?.content || ''
  });

  React.useEffect(() => {
    if (editingTemplate) {
      setFormData({
        name: editingTemplate.name,
        subject: editingTemplate.subject,
        content: editingTemplate.content
      });
    } else {
      setFormData({
        name: '',
        subject: '',
        content: ''
      });
    }
  }, [editingTemplate, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.subject.trim()) {
      return;
    }

    onCreateTemplate({
      name: formData.name.trim(),
      subject: formData.subject.trim(),
      content: formData.content || '<div><h3>Hi [Name]</h3><p>Your email content goes here...</p><p>Best Regards,<br/>Tradero.io</p></div>'
    });

    // Reset form
    setFormData({
      name: '',
      subject: '',
      content: ''
    });
    
    onClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      subject: '',
      content: ''
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-[#32324d] font-bold text-[20px]">
            {editingTemplate ? 'Edit Template' : 'Create New Template'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-[#32324d] font-medium">
              Template Name *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter template name"
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="subject" className="text-[#32324d] font-medium">
              Email Subject *
            </Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
              placeholder="Enter email subject line"
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="content" className="text-[#32324d] font-medium">
              Initial Content (Optional)
            </Label>
            <textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Enter initial email content or leave blank for default template"
              className="mt-1 w-full min-h-[100px] p-3 border border-gray-300 rounded-md resize-vertical"
            />
            <p className="text-xs text-gray-500 mt-1">
              You can use variables like [Name], [Bank Name], [Request Number] in your content
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="px-6"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#293fcc] hover:bg-[#185abc] text-white px-6"
            >
              {editingTemplate ? 'Update Template' : 'Create Template'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
