'use client';

import React, { useState } from 'react';
import { LuChevronLeft, LuEye, LuEyeOff } from 'react-icons/lu';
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
import { userFormSchema } from '@/components/forms/settings/user.validation';
import { EditUserFormProps, UserFormData, SettingsUser } from '@/interfaces/interface';

export default function EditUserForm({ user, onBack, onSave }: EditUserFormProps) {
  const form = useForm<UserFormData>({
    resolver: yupResolver(userFormSchema) as any,
    defaultValues: {
      firstName: user.name.split(' ')[0] || '',
      lastName: user.name.split(' ').slice(1).join(' ') || '',
      email: user.email,
      username: user.username,
      password: '',
      passwordConfirm: ''
    },
  });

  const { control, handleSubmit, formState: { errors } } = form;

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const onFormSubmit = (values: UserFormData) => {
    onSave(values);
  };

  return (
    <div className="bg-[#f6f6f9] min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.18)] px-14 py-6">
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#293fcc] hover:text-[#293fcc]/80 transition-colors mb-2"
            >
              <LuChevronLeft className="w-2.5 h-2.5" />
              <span className="text-[12px] font-bold uppercase font-roboto">BACK</span>
            </button>
            <h1 className="text-[32px] font-bold text-[#32324d] font-roboto leading-[40px]">
              Edit {user.name.split(' ')[0]}
            </h1>
          </div>
          <button
            onClick={handleSubmit(onFormSubmit)}
            className="bg-[#293fcc] text-white px-4 py-2.5 rounded-[4px] flex items-center gap-2 hover:bg-[#293fcc]/90 transition-colors"
          >
            <span className="text-[14px] font-bold font-roboto">Save</span>
          </button>
        </div>
      </div>

      {/* Main Form Content */}
      <div className="flex-1 p-6 flex justify-center items-start">
        <div className="bg-white rounded-[4px] border-[0.5px] border-[#eaeaef] shadow-[0px_1px_4px_0px_rgba(33,33,52,0.1)] w-[1031px] min-h-[396px] relative p-8">
          {/* Role Info Section */}
          <div className="mb-6">
            <div className="flex justify-end mb-4">
              <div className="bg-[#eaeaef] border border-[#dcdce4] text-[#666687] text-[12px] font-bold px-4 py-2 rounded-[4px] font-roboto">
                4 user with this role
              </div>
            </div>
          </div>

          {/* User Details Section */}
          <div className="mb-6">
            <h3 className="text-[16px] font-medium text-[#32324d] font-roboto mb-6">User details</h3>
            
            <Form {...form}>
              <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
                {/* First Name and Last Name */}
                <div className="grid grid-cols-2 gap-6">
                  <FormField
                    control={control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-1">
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto">
                          First name <span className="text-[#d02b20]">*</span>
                        </FormLabel>
                        <FormControl>
                          <input
                            type="text"
                            placeholder="Enter first name"
                            className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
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
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto">
                          Last name
                        </FormLabel>
                        <FormControl>
                          <input
                            type="text"
                            placeholder="Enter last name"
                            className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-500 text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Email and Username */}
                <div className="grid grid-cols-2 gap-6">
                  <FormField
                    control={control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-1">
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto">
                          Email <span className="text-[#d02b20]">*</span>
                        </FormLabel>
                        <FormControl>
                          <input
                            type="email"
                            placeholder="Enter email"
                            className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#32324d] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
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
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto">
                          Username
                        </FormLabel>
                        <FormControl>
                          <input
                            type="text"
                            placeholder="Enter username"
                            className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 text-[14px] text-[#666687] font-roboto focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-500 text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-2 gap-6">
                  <FormField
                    control={control}
                    name="password"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-1">
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto">
                          Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Enter password"
                              className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 pr-10 text-[14px] text-[#32324d] font-roboto w-full focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                              {...field}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#666687] hover:text-[#32324d]"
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
                        <FormLabel className="text-[12px] font-bold text-[#32324d] font-roboto">
                          Password confirmation
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <input
                              type={showPasswordConfirm ? 'text' : 'password'}
                              placeholder="Confirm password"
                              className="bg-white border border-[#dcdce4] rounded-[4px] px-4 py-2.5 pr-10 text-[14px] text-[#32324d] font-roboto w-full focus:outline-none focus:ring-2 focus:ring-[#293fcc] focus:border-transparent"
                              {...field}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#666687] hover:text-[#32324d]"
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
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
