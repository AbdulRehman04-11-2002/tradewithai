'use client'

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm, Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { createTemplateSchema } from '@/components/forms/email-templates/create-template.validation';
import { TemplateFormData } from '@/interfaces/emailTemplate';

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
  const form = useForm<TemplateFormData>({
    resolver: yupResolver(createTemplateSchema) as Resolver<TemplateFormData>,
    defaultValues: {
      key: '',
      subject: '',
      content: '',
    },
  });

  const { control, handleSubmit, reset, formState: { isValid } } = form;

  const onSubmit = (values: TemplateFormData) => {
    onCreate({
      key: values.key.trim(),
      subject: values.subject.trim(),
      content: values.content || '<p>Start typing your email content here...</p>'
    });
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Template</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Template Key */}
            <FormField
              control={control}
              name="key"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Template Name <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Bank Bid Receive"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Subject */}
            <FormField
              control={control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Email Subject <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., New Bid on Request #[Request Number]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Initial Content (Optional) */}
            <FormField
              control={control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial Content (Optional)</FormLabel>
                  <FormControl>
                    <textarea
                      {...field}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:ring-2 focus:ring-[#293fcc] resize-none"
                      placeholder="Leave empty to start with a blank template"
                      rows={4}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Footer */}
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={onClose} type="button">
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!isValid}
              >
                Create Template
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
