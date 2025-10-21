import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm, Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "./register.validation";
import Image from 'next/image';
import React, { useState } from 'react';
import { IoIosEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { RegisterPayload, RegisterFormData } from "@/services/interface/auth/auth.interface";
import Link from "next/link";
import { useRegister } from "@/services/mutation/auth.mutation";

export default function RegisterForm(): React.ReactNode {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const registerMutation = useRegister();

    const form = useForm<RegisterFormData>({
        resolver: yupResolver(registerSchema) as Resolver<RegisterFormData>,
        mode: 'onChange', // This ensures validation happens on every change
        defaultValues: {
            fullName: "",
            email: "",
            corporateName: "",
            designation: "",
            username: "",
            password: "",
            confirmPassword: "",
            keepUpdated: false,
        },
    });

    const onSubmit = (values: RegisterFormData) => {
        // Transform form data to API payload
        const payload: RegisterPayload = {
            email: values.email,
            password: values.password,
            fullName: values.fullName,
            corporateName: values.corporateName,
            designation: values.designation,
            username: values.username,
            role: "corporate",
        };
        
        registerMutation.mutate(payload);
    };


    return (
        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg w-full max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
                <Image src="/assets/logo.svg" alt="Logo" width={60} height={60} className="" />
            </div>
            <h2 className="text-center text-[32px] font-normal text-[#32324d] mb-2" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '40px' }}>Welcome to Tredora.io!</h2>
            <p className="text-center text-[16px] text-[#8e8ea9] mb-8" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '24px' }}>
                Credentials are only used to authenticate in Strapi. All data will be stored in your database.
            </p>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Full Name<span className="text-[#d02b20]">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        placeholder="Hania Hasan"
                                        className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 text-[14px] text-[#666687]" 
                                        style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Email<span className="text-[#d02b20]">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="haniahasan@gmail.com"
                                        className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 text-[14px] text-[#666687]" 
                                        style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <FormField
                            control={form.control}
                            name="corporateName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Corporate name<span className="text-[#d02b20]">*</span></FormLabel>
                                    <FormControl>
                                        <Input
                                            type="text"
                                            placeholder=""
                                            className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 text-[14px] text-[#666687]" 
                                        style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-red-500 text-sm" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="designation"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Designation</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="text"
                                            placeholder=""
                                            className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 text-[14px] text-[#666687]" 
                                        style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-red-500 text-sm" />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Add Username<span className="text-[#d02b20]">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        placeholder="hania.tredero.io"
                                        className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 text-[14px] text-[#666687]" 
                                        style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                        {...field}
                                    />
                                </FormControl>
                                <p className="text-[#666687] text-[12px] mt-1" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '16px' }}>This username will be used as your domain</p>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Password<span className="text-[#d02b20]">*</span></FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            placeholder=""
                                            className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 pr-10 text-[14px] text-[#666687]" 
                                            style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                            {...field}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showPassword ? <IoIosEyeOff size={24} /> : <FaEye size={21} />}
                                        </button>
                                    </div>
                                </FormControl>
                                <p className="text-[#666687] text-[12px] mt-1" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '16px' }}>Password must be at least 8 characters, 1 uppercase, 1 lowercase & 1 number</p>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#32324d] font-bold text-[12px]" style={{ fontFamily: 'Roboto', fontWeight: 700 }}>Confirmation password<span className="text-[#d02b20]">*</span></FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder=""
                                            className="h-10 px-4 rounded border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 pr-10 text-[14px] text-[#666687]" 
                                            style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                                            {...field}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showConfirmPassword ? <IoIosEyeOff size={24} /> : <FaEye size={21} />}
                                        </button>
                                    </div>
                                </FormControl>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="keepUpdated"
                        render={({ field }) => ( 
                            <FormItem className="flex items-start space-x-3">
                                <FormControl>
                                    <input
                                        type="checkbox"
                                        id="keep-updated"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1 flex-shrink-0"
                                        checked={field.value}
                                        onChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="flex-1">
                                    <FormLabel htmlFor="keep-updated" className="text-[#32324d] text-[14px] leading-5 block" style={{ fontFamily: 'Roboto', fontWeight: 400 }}>
                                        Keep me updated about the new features and upcoming improvements (by doing this you accept the{' '}
                                        <Link href="/terms" className="text-[#4945ff] hover:underline cursor-pointer" target="_blank" rel="noopener noreferrer">
                                            terms
                                        </Link>
                                        {' '}and{' '}
                                        <Link href="/privacy-policy" className="text-[#4945ff] hover:underline cursor-pointer" target="_blank" rel="noopener noreferrer">
                                            the privacy policy
                                        </Link>
                                        ).
                                    </FormLabel>
                                </div>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <Button 
                        type="submit" 
                        className="w-full bg-[#293fcc] hover:bg-[#1e2a99] text-white py-3 rounded-lg font-normal transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-[14px] cursor-pointer" 
                        style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '16px' }}
                        disabled={registerMutation.isPending}
                    >
                        {registerMutation.isPending ? 'Creating account...' : "Let's start"}
                    </Button>
                </form>
            </Form>
            <div className="mt-2 text-center">
                <span className="text-gray-600 text-sm">Have an account?</span>
                <Link
                    href="/login"
                    className="ml-2 text-blue-600 font-semibold hover:underline transition-colors"
                >
                    Login
                </Link>
            </div>
        </div>
    );
}
