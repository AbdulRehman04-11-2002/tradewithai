'use client'

import React from 'react';
import { LuMove, LuPalette, LuLink, LuCheck, LuX } from 'react-icons/lu';
import { cn } from '@/lib/utils';
import { ButtonEditorProps, ButtonFormData } from '@/interfaces/interface';
import { buttonFormSchema } from '@/components/forms/email-templates/button.validation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function ButtonEditor({ isOpen, onClose, onInsert, initialData }: ButtonEditorProps) {
  const form = useForm<ButtonFormData>({
    resolver: yupResolver(buttonFormSchema) as any,
    defaultValues: {
      text: initialData?.text || 'Button Text',
      url: initialData?.url || '#',
      color: initialData?.color || '#ffffff',
      backgroundColor: initialData?.backgroundColor || '#293fcc',
      alignment: initialData?.alignment || 'center'
    },
  });

  const { control, handleSubmit, watch, formState: { errors } } = form;
  const watchedValues = watch();

  const onFormSubmit = (data: ButtonFormData) => {
    const buttonHtml = `
      <div style="margin: 20px 0; ${data.alignment === 'left' ? 'text-align: left' : 
                                   data.alignment === 'right' ? 'text-align: right' : 'text-align: center'}">
        <a href="${data.url}" 
           style="background-color: ${data.backgroundColor}; 
                  color: ${data.color}; 
                  padding: 12px 24px; 
                  text-decoration: none; 
                  border-radius: 6px; 
                  display: inline-block; 
                  font-weight: 500;
                  font-size: 14px;
                  font-family: Poppins, sans-serif;
                  border: none;
                  cursor: pointer;
                  transition: opacity 0.2s;"
           onmouseover="this.style.opacity='0.9'"
           onmouseout="this.style.opacity='1'"
           data-editable-button="true">
          ${data.text}
        </a>
      </div>
    `;
    
    onInsert(buttonHtml);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[500px] max-w-[90vw]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-[#32324d]">Insert Button</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <LuX className="h-5 w-5" />
          </button>
        </div>

        <Form {...form}>
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            {/* Button Text */}
            <FormField
              control={control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-[#32324d]">
                    Button Text
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter button text"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-xs" />
                </FormItem>
              )}
            />

            {/* Button URL */}
            <FormField
              control={control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-[#32324d]">
                    <LuLink className="h-4 w-4 inline mr-1" />
                    Button URL
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="url"
                      placeholder="https://example.com"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-xs" />
                </FormItem>
              )}
            />

            {/* Colors */}
            <div className="grid grid-cols-2 gap-4">
              {/* Background Color */}
              <FormField
                control={control}
                name="backgroundColor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-[#32324d]">
                      <LuPalette className="h-4 w-4 inline mr-1" />
                      Background Color
                    </FormLabel>
                    <FormControl>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          {...field}
                          className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        />
                        <Input
                          placeholder="#293fcc"
                          className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc] text-sm"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 text-xs" />
                  </FormItem>
                )}
              />

              {/* Text Color */}
              <FormField
                control={control}
                name="color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-[#32324d]">
                      Text Color
                    </FormLabel>
                    <FormControl>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          {...field}
                          className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                        />
                        <Input
                          placeholder="#ffffff"
                          className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#293fcc] text-sm"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 text-xs" />
                  </FormItem>
                )}
              />
            </div>

            {/* Alignment */}
            <FormField
              control={control}
              name="alignment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-[#32324d]">
                    <LuMove className="h-4 w-4 inline mr-1" />
                    Button Position
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      {(['left', 'center', 'right'] as const).map((align) => (
                        <button
                          key={align}
                          type="button"
                          onClick={() => field.onChange(align)}
                          className={cn(
                            "flex-1 p-2 border rounded-md text-sm font-medium transition-colors",
                            field.value === align
                              ? "bg-[#293fcc] text-white border-[#293fcc]"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                          )}
                        >
                          {align.charAt(0).toUpperCase() + align.slice(1)}
                        </button>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage className="text-red-500 text-xs" />
                </FormItem>
              )}
            />

            {/* Preview */}
            <div>
              <label className="block text-sm font-medium text-[#32324d] mb-2">
                Preview
              </label>
              <div 
                className="p-4 border border-gray-200 rounded-md bg-gray-50"
                style={{ textAlign: watchedValues.alignment }}
              >
                <a
                  href="#"
                  style={{
                    backgroundColor: watchedValues.backgroundColor,
                    color: watchedValues.color,
                    padding: '12px 24px',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    display: 'inline-block',
                    fontWeight: '500',
                    fontSize: '14px',
                    fontFamily: 'Poppins, sans-serif',
                    cursor: 'default'
                  }}
                  onClick={(e) => e.preventDefault()}
                >
                  {watchedValues.text}
                </a>
              </div>
            </div>
          </form>
        </Form>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            onClick={handleSubmit(onFormSubmit)}
            className="px-4 py-2 bg-[#293fcc] text-white rounded-md hover:bg-[#185abc] transition-colors flex items-center gap-2"
          >
            <LuCheck className="h-4 w-4" />
            Insert Button
          </Button>
        </div>
      </div>
    </div>
  );
}
