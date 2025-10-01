'use client'

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LuX, LuBuilding2 } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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

export default function AddBankModal({ isOpen, onClose, onSubmit }: AddBankModalProps) {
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
      contactEmail: '',
      countryCode: 'SA'
    },
  });

  const { control, handleSubmit, formState: { errors }, reset } = form;

  const onFormSubmit = (values: BankFormData) => {
    onSubmit(values);
    reset();
  };

  const bankTypes = [
    { value: 'confirming', label: 'Confirming Bank' },
    { value: 'current', label: 'Current Bank' },
    { value: 'preferred', label: 'Preferred Bank' },
    { value: 'advising', label: 'Advising Bank' }
  ];

  const countryCodes = [
    { value: 'SA', label: 'SA', code: '+966' },
    { value: 'AE', label: 'AE', code: '+971' },
    { value: 'US', label: 'US', code: '+1' },
    { value: 'UK', label: 'UK', code: '+44' },
    { value: 'IN', label: 'IN', code: '+91' },
    { value: 'PK', label: 'PK', code: '+92' },
  ];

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
                        {bankTypes.map((type) => (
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
                        <div className="flex bg-white border border-[#d5d7da] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                          <FormField
                            control={control}
                            name="countryCode"
                            render={({ field: countryField }) => (
                              <FormItem>
                                <FormControl>
                                  <Select
                                    value={countryField.value}
                                    onValueChange={countryField.onChange}
                                  >
                                    <SelectTrigger className="w-auto border-none shadow-none bg-gray-50 rounded-tl-[8px] rounded-bl-[8px] rounded-tr-none rounded-br-none border-r border-r-[#d5d7da] focus:ring-0">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {countryCodes.map((country) => (
                                        <SelectItem key={country.value} value={country.value}>
                                          <div className="flex items-center gap-2">
                                            <span>{country.label}</span>
                                          </div>
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                          <Input
                            placeholder={countryCodes.find(c => c.value === form.watch('countryCode'))?.code || '+966'}
                            className="border-none shadow-none rounded-tl-none rounded-bl-none text-[16px] text-[#717680] focus-visible:ring-0 flex-1"
                            {...field}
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
                className="bg-[#1aa053] hover:bg-[#1aa053]/90 text-white font-semibold text-[16px] px-8 py-4 h-[57px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              >
                Add
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
