import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "@/components/forms/auth/register/register.validation";
import Image from 'next/image';
import React, { useState } from 'react';
import { IoIosEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { RegisterFormValues, RegisterPayload } from "@/services/interface/auth/auth.interface"
import { useRegister } from "@/services/api/hooks/useAuthQueries";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterForm(): React.ReactNode {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();

    const registerMutation = useRegister();

    const form = useForm<RegisterFormValues>({
        resolver: yupResolver(registerSchema),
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

    const onSubmit = (values: RegisterFormValues) => {
        const payload: RegisterPayload = {
            email: values.email,
            password: values.password,
            fullName: values.fullName,
            corporateName: values.corporateName,
            designation: values.designation,
            username: values.username,
            role: "true",
        };
        registerMutation.mutate(payload, {
            onSuccess: () => {
                toast.success("Registration successful!");
                router.push("/login");
            },
            onError: (error: any) => {
                const status = error?.response?.status;
                if (status === 409) {
                    toast.error(error?.response?.data?.msg || "User with this email or username already exists");
                } else {
                    toast.error(error?.response?.data?.msg || "Registration failed");
                }
            },
        });
    };

    return (
        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg w-full max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
                <Image src="/assets/logo.svg" alt="Logo" width={60} height={60} className="" />
            </div>
            <h2 className="text-center text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Welcome to Tredora.io!</h2>
            <p className="text-center text-sm text-gray-500 mb-8">
                Credentials are only used to authenticate in Strapi. All data will be stored in your database.
            </p>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Full Name<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        placeholder="Hania Hasan"
                                        className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="corporateName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Corporate Name<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        placeholder="Acme Corporation"
                                        className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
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
                                <FormLabel className="text-gray-700 font-medium">Designation<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        placeholder="CEO"
                                        className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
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
                                <FormLabel className="text-gray-700 font-medium">Email<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="haniahasan@gmail.com"
                                        className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Add Username<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        placeholder="hania.tredero.io"
                                        className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                                        {...field}
                                    />
                                </FormControl>
                                <p className="text-gray-500 text-sm mt-1">This username will be used as your domain</p>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Password<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            placeholder=""
                                            className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 pr-10"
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
                                <p className="text-gray-500 text-xs mt-1">Password must be at least 6 characters</p>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-700 font-medium">Confirmation password<span className="text-red-500">*</span></FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder=""
                                            className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 pr-10"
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
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                                        checked={field.value}
                                        onChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="  ">
                                    <FormLabel htmlFor="keep-updated" className="text-gray-700 font-normal">
                                        Keep me updated about the new features and upcoming improvements (by doing this you accept the{' '}
                                        <Link href="/terms" className="text-blue-600 font-bold hover:underline mb-3" target="_blank" rel="noopener noreferrer">
                                            terms
                                        </Link>
                                        <span className="mb-3">and</span>
                                        <Link href="/privacy-policy" className="text-blue-600 font-bold hover:underline mt-0 mb-3" target="_blank" rel="noopener noreferrer">
                                            privacy 
                                        </Link>
                                        <span className=" pr-5 mb-3">policy).</span>
                                        
                                    </FormLabel>
                                </div>
                                <FormMessage className="text-red-500 text-sm" />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-200">
                        Let&apos;s start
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
