'use client'

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CreateTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: { key: string; subject: string; content: string }) => void;
}

export default function CreateTemplateModal({
  isOpen,
  onClose,
  onCreate
}: CreateTemplateModalProps) {
  const [key, setKey] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');

  const handleCreate = () => {
    if (!key.trim() || !subject.trim()) {
      alert('Please fill in template name and subject');
      return;
    }

    onCreate({
      key: key.trim(),
      subject: subject.trim(),
      content: content || '<p>Start typing your email content here...</p>'
    });

    // Reset form
    setKey('');
    setSubject('');
    setContent('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Template</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Template Key */}
          <div className="space-y-2">
            <Label htmlFor="template-name">
              Template Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="template-name"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="e.g., Bank Bid Receive"
            />
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="email-subject">
              Email Subject <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., New Bid on Request #[Request Number]"
            />
          </div>

          {/* Initial Content (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="initial-content">Initial Content (Optional)</Label>
            <textarea
              id="initial-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:ring-2 focus:ring-[#293fcc] resize-none"
              placeholder="Leave empty to start with a blank template"
              rows={4}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleCreate}>
            Create Template
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
