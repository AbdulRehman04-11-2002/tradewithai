'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LuArrowLeft, LuSave, LuEye, LuEyeOff } from 'react-icons/lu';
import UsersPermissions from '@/components/settings/UsersPermissions';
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
import { adminFormSchema } from '@/components/forms/settings/admin.validation';
import { EditAdminFormProps, AdminFormData } from '@/interfaces/interface';

export default function EditAdminForm({ onBack, onSave, initialData }: EditAdminFormProps) {
  const form = useForm<AdminFormData>({
    resolver: yupResolver(adminFormSchema) as Resolver<AdminFormData>,
    defaultValues: {
      name: 'Author',
      description: 'Authors can manage and publish the content they created',
      firstName: 'Kai',
      lastName: 'Doe',
      email: 'kai@doe.com',
      username: 'kai_doe',
      password: '',
      passwordConfirm: '',
      ...initialData
    },
  });

  const { control, handleSubmit, watch } = form;

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const onFormSubmit = (values: AdminFormData) => {
    onSave(values);
  };

  const watchedValues = watch();

  return (
    <div className="bg-[#f6f6f9] min-h-screen">
      {/* Header */}
      <div className="bg-[#f6f6f9] border-b border-[rgba(0,0,0,0.17)] px-14 py-6">
        <div className="flex items-center justify-between max-w-full">
          <div className="flex-1">
            {/* Back Button */}
            <button 
              onClick={onBack}
              className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
            >
              <LuArrowLeft className="w-2.5 h-2.5 text-[#4945ff]" />
              <span className="text-[12px] font-bold text-[#4945ff] uppercase leading-[16px] font-roboto">
                BACK
              </span>
            </button>

            {/* Title and Description */}
            <h1 className="text-[32px] font-semibold text-[#32324d] leading-[40px] font-roboto mb-2">
              Edit Admin
            </h1>
            <p className="text-[16px] text-[#666687] leading-[24px] font-roboto">
              Define the rights given to the role
            </p>
          </div>

          {/* Save Button */}
          <Button 
            onClick={handleSubmit(onFormSubmit)}
            className="bg-[#293fcc] hover:bg-[#293fcc]/90 text-white px-4 py-2.5 rounded-[4px] flex items-center gap-2 shrink-0"
          >
            <LuSave className="w-3 h-3" />
            <span className="text-[14px] font-bold leading-[16px] font-roboto">
              Save
            </span>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-14 py-6">
        <div className="max-w-[1031px]">
          {/* Main Form Container */}
          <div className="bg-white rounded-[4px] border-[0.5px] border-[#eaeaef] shadow-[0px_1px_4px_0px_rgba(26,26,67,0.1)] p-6 mb-4">
            
            <Form {...form}>
              <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
                {/* Role Info Section */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-[16px] text-[#32324d] font-roboto mb-1">{watchedValues.name}</h3>
                    <p className="text-[12px] text-[#666687] font-roboto leading-[16px] mb-3">
                      {watchedValues.description}
                    </p>
                    <span className="bg-[#eaeaef] border border-[#dcdce4] text-[#666687] text-[12px] font-bold px-4 py-2 rounded-[4px] font-roboto">
                      1 user with this role
                    </span>
                  </div>
                </div>

                {/* Name and Description Fields */}
                <div className="grid grid-cols-2 gap-6">
                  {/* Name Field */}
                  <FormField
                    control={control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-1">
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                          Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-500 text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Description Field */}
                  <FormField
                    control={control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-1">
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                          Description
                        </FormLabel>
                        <FormControl>
                          <textarea
                            className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-20 resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-500 text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Admin Details Section */}
                <div>
                  <h3 className="text-[16px] font-medium text-[#32324d] font-roboto mb-6 leading-[20px]">
                    Admin Details
                  </h3>
                  
                  {/* First Row: First Name and Last Name */}
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <FormField
                      control={control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem className="flex flex-col gap-1">
                          <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                            First name<span className="text-[#d02b20]">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500 text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem className="flex flex-col gap-1">
                          <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                            Last name
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500 text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Second Row: Email and Username */}
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <FormField
                      control={control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="flex flex-col gap-1">
                          <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                            Email<span className="text-[#d02b20]">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500 text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={control}
                      name="username"
                      render={({ field }) => (
                        <FormItem className="flex flex-col gap-1">
                          <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                            Username
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#666687] font-roboto leading-[20px] h-10"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500 text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Third Row: Password and Password Confirmation */}
                  <div className="grid grid-cols-2 gap-6">
                    <FormField
                      control={control}
                      name="password"
                      render={({ field }) => (
                        <FormItem className="flex flex-col gap-1">
                          <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                            Password
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showPassword ? "text" : "password"}
                                className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10 pr-10"
                                {...field}
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-[#666687] hover:text-[#32324d]"
                              >
                                {showPassword ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage className="text-red-500 text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={control}
                      name="passwordConfirm"
                      render={({ field }) => (
                        <FormItem className="flex flex-col gap-1">
                          <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto leading-[16px]">
                            Password confirmation
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showPasswordConfirm ? "text" : "password"}
                                className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto leading-[20px] h-10 pr-10"
                                {...field}
                              />
                              <button
                                type="button"
                                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                                className="absolute right-3 top-3 text-[#666687] hover:text-[#32324d]"
                              >
                                {showPasswordConfirm ? <LuEyeOff className="w-4 h-4" /> : <LuEye className="w-4 h-4" />}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage className="text-red-500 text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </form>
            </Form>
          </div>

          {/* Users-permissions Component */}
          <UsersPermissions />
        </div>
      </div>
    </div>
  );
}
