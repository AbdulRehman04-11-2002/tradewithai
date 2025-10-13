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
import { bankFormSchema } from '@/components/forms/banks/bank.validation';
import { AddBankModalProps, BankFormData } from '@/interfaces/interface';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { BANK_TYPES } from '@/utils/constant';
import { useCreateBank } from '@/services/mutation/bank.mutation';

export default function AddBankModal({ isOpen, onClose }: AddBankModalProps) {
  const form = useForm<BankFormData>({
    resolver: yupResolver(bankFormSchema),
    defaultValues: {
      bankType: 'confirming',
      country: '',
      city: '',
      bankName: '',
      swiftCode: '',
      contactName: '',
      contactPhone: '',
      contactEmail: ''
    },
  });

  const { control, handleSubmit, reset } = form;
  const createBankMutation = useCreateBank();

  const onFormSubmit = (values: BankFormData) => {
    // Transform form data to API format
    const bankData = {
      country: values.country,
      city: values.city,
      name: values.bankName,
      swiftCode: values.swiftCode,
      type: values.bankType.toUpperCase() as 'CONFIRMING' | 'CURRENT',
      contacts: [{
        name: values.contactName,
        phone: values.contactPhone,
        email: values.contactEmail
      }]
    };
    
    createBankMutation.mutate(bankData, {
      onSuccess: () => {
        reset();
        onClose();
      }
    });
  };



  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-[715px]! max-h-[85vh] p-0 bg-white rounded-2xl shadow-[0px_20px_24px_-4px_rgba(10,13,18,0.1),0px_8px_8px_-4px_rgba(10,13,18,0.04)] my-8 overflow-y-auto"
        showCloseButton={false}
      >
        {/* Header */}
        <DialogHeader className="bg-white p-6 pb-5 border-b">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="w-12 h-12 bg-white rounded-[10px] border border-[#e9eaeb] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)] flex items-center justify-center">
                <LuBuilding2 className="w-6 h-6 text-[#414651]" />
              </div>
              {/* Title */}
              <DialogTitle className="text-[#181d27] text-[26px] font-semibold leading-7">
                Add Bank
              </DialogTitle>
            </div>
            {/* Close Button */}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onClose}
              className="h-10 w-10 rounded-lg hover:bg-gray-100 -mt-1 -mr-1"
            >
              <LuX className="h-6 w-6 text-[#717680]" />
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <Form {...form}>
          <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 pt-5">
            {/* Choose Bank Type Section */}
            <div className="mb-8">
              <h3 className="text-[20px] font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px] leading-tight mb-4">
                Choose Bank Type
              </h3>
              
              <FormField
                control={control}
                name="bankType"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="flex gap-6 mb-6">
                        {BANK_TYPES.map((type) => (
                          <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              {...field}
                              value={type.value}
                              checked={field.value === type.value}
                              className="w-4 h-4 text-[#4945ff] border-[#d5d7da] focus:ring-[#4945ff] focus:ring-2"
                            />
                            <span className="text-[13px] text-black">
                              {type.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />

              {/* Divider */}
              <div className="h-px bg-[#e9eaeb] mb-8" />
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Country */}
              <FormField
                control={control}
                name="country"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-[#414651] text-[14px] font-medium">
                      Country
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Pakistan"
                        className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />

              {/* City */}
              <FormField
                control={control}
                name="city"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-[#414651] text-[14px] font-medium">
                      City
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Karachi"
                        className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />

              {/* Bank Name */}
              <FormField
                control={control}
                name="bankName"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-[#414651] text-[14px] font-medium">
                      Bank Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Al habib"
                        className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />

              {/* Swift Code */}
              <FormField
                control={control}
                name="swiftCode"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-[#414651] text-[14px] font-medium">
                      Swift Code
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="ALHABIBIB"
                        className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />
            </div>

            {/* Add Contact Person Section */}
            <div className="mb-8">
              <h3 className="text-[20px] font-medium text-[rgba(0,0,0,0.92)] tracking-[0.2px] leading-tight mb-6">
                Add contact person
              </h3>
              
              <div className="grid grid-cols-2 gap-6 mb-4">
                {/* Contact Name */}
                <FormField
                  control={control}
                  name="contactName"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[#414651] text-[14px] font-medium">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ali"
                          className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                {/* Contact Phone */}
                <FormField
                  control={control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[#414651] text-[14px] font-medium">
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
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Contact Email */}
              <FormField
                control={control}
                name="contactEmail"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-[#414651] text-[14px] font-medium">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Ali@gmailcom"
                        className="bg-white border-[#d5d7da] rounded-[8px] px-3.5 py-2.5 text-[16px] text-[#717680] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-sm" />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={createBankMutation.isPending}
                className="bg-[#1aa053] hover:bg-[#1aa053]/90 text-white font-semibold text-[16px] px-8 py-4 h-[57px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              >
                {createBankMutation.isPending ? 'Creating...' : 'Add'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
