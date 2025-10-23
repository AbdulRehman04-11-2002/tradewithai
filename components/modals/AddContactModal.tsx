'use client'

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LuX, LuBuilding2 } from 'react-icons/lu';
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
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactFormSchema } from '@/components/forms/banks/contact.validation';
import { AddContactModalProps, ContactFormData } from '@/interfaces/interface';
import { useAddContacts } from '@/services/mutation/bank.mutation';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

export default function AddContactModal({ isOpen, onClose, bankId }: AddContactModalProps) {
  const addContactsMutation = useAddContacts();
  
  const form = useForm<ContactFormData>({
    resolver: yupResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: ''
    },
  });

  const { control, handleSubmit, reset } = form;

  const onFormSubmit = async (values: ContactFormData) => {
    await addContactsMutation.mutateAsync({
      bankId,
      payload: {
        contacts: [values]
      }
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
      <DialogContent 
        className="max-w-[715px]! max-h-[90vh] p-0 bg-white rounded-[16px] shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)] flex flex-col"
        showCloseButton={false}
      >
        {/* Header */}
        <DialogHeader className="bg-white px-[39px] pt-[32px] pb-[20px] border-b border-[#eaeaef] rounded-[16px]">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-[23px]">
              {/* Icon */}
              <div className="w-[24px] h-[24px] flex items-center justify-center">
                <LuBuilding2 className="w-6 h-6 text-[#414651]" />
              </div>
              {/* Title */}
              <DialogTitle className="text-[#181d27] text-[26px] font-semibold leading-[28px]">
                Add Contact
              </DialogTitle>
            </div>
            {/* Close Button */}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleClose}
              className="h-6 w-6 rounded-lg hover:bg-gray-100"
            >
              <LuX className="h-4 w-4 text-[#717680]" />
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="px-[39px] py-[32px] overflow-y-auto flex-1">
          {/* Section Title */}
          <h3 className="text-[20px] font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px] leading-[20px] mb-[32px]">
            Add contact person
          </h3>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-[32px]">
              {/* Name and Phone Row */}
              <div className="grid grid-cols-2 gap-[24px]">
                {/* Name Field */}
                <FormField
                  control={control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-[6px]">
                      <FormLabel className="text-[#414651] text-[14px] font-medium leading-[20px]">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ali"
                          className="h-[44px] px-[14px] py-[10px] border border-[#d5d7da] rounded-[8px] text-[16px] leading-[24px] placeholder:text-[#717680]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />

                {/* Phone Field */}
                <FormField
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="space-y-[6px]">
                      <FormLabel className="text-[#414651] text-[14px] font-medium leading-[20px]">
                        Phone*
                      </FormLabel>
                      <FormControl>
                        <div className="phone-input-container">
                          <PhoneInput
                            value={field.value}
                            onChange={field.onChange}
                            defaultCountry="SA"
                            placeholder="+966"
                            className="phone-input"
                            countrySelectProps={{
                              className: "country-select"
                            }}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Email Field */}
              <FormField
                control={control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-[6px]">
                    <FormLabel className="text-[#414651] text-[14px] font-medium leading-[20px]">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Ali@gmail.com"
                        className="h-[44px] px-[14px] py-[10px] border border-[#d5d7da] rounded-[8px] text-[16px] leading-[24px] placeholder:text-[#717680]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-xs" />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <div className="flex justify-end pt-[24px]">
                <Button
                  type="submit"
                  disabled={addContactsMutation.isPending}
                  className="bg-[#1aa053] hover:bg-[#18a04f] text-white! text-body-large disabled:opacity-50"
                >
                  {addContactsMutation.isPending ? 'Adding...' : 'Add'}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
