'use client'

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { emailTemplateFormSchema } from '@/components/forms/email-templates/email-template.validation';
import { CreateTemplateModalProps, EmailTemplateFormData } from '@/interfaces/interface';
import { EmailTemplate } from '@/interfaces/emailTemplate';

export default function CreateTemplateModal({
  isOpen,
  onClose,
  onCreateTemplate,
  editingTemplate
}: CreateTemplateModalProps) {
  const form = useForm<EmailTemplateFormData>({
    resolver: yupResolver(emailTemplateFormSchema) as any,
    defaultValues: {
      name: editingTemplate?.name || '',
      subject: editingTemplate?.subject || '',
      content: editingTemplate?.content || ''
    },
  });

  const { control, handleSubmit, formState: { errors }, reset } = form;

  const onFormSubmit = (values: EmailTemplateFormData) => {
    onCreateTemplate({
      name: values.name.trim(),
      subject: values.subject.trim(),
      content: values.content || '<div><h3>Hi [Name]</h3><p>Your email content goes here...</p><p>Best Regards,<br/>Tradero.io</p></div>'
    });
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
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
        
        <Form {...form}>
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            <FormField
              control={control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#32324d] font-medium">
                    Template Name *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter template name"
                      className="mt-1"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#32324d] font-medium">
                    Email Subject *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter email subject line"
                      className="mt-1"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[#32324d] font-medium">
                    Initial Content (Optional)
                  </FormLabel>
                  <FormControl>
                    <textarea
                      placeholder="Enter initial email content or leave blank for default template"
                      className="mt-1 w-full min-h-[100px] p-3 border border-gray-300 rounded-md resize-vertical"
                      {...field}
                    />
                  </FormControl>
                  <p className="text-xs text-gray-500 mt-1">
                    You can use variables like [Name], [Bank Name], [Request Number] in your content
                  </p>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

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
        </Form>
      </DialogContent>
    </Dialog>
  );
}
