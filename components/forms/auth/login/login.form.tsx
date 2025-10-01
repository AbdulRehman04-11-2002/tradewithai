import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "@/components/forms/auth/login/login.validation";
import Image from 'next/image';
import React, { useState } from 'react';
import { IoIosEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import {LoginPayload} from "@/services/interface/auth/auth.interface"
import { useLogin } from "@/services/api/hooks/useAuthQueries";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm(): React.ReactNode {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const loginMutation = useLogin();

  const form = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const { control, handleSubmit, formState: { errors }, setValue } = form;

  const onSubmit = (values: LoginPayload) => {
    values.rememberMe = rememberMe;
    loginMutation.mutate(values, {
      onSuccess: () => {
        toast.success("Login successful!");
        router.push("/onboarding");
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.msg || "Login failed");
      },
    });
  };

  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg w-full max-w-lg mx-auto">
      <div className="flex justify-center mb-6">
        <Image src="/assets/logo.svg" alt="Logo" width={60} height={60} className="" />
      </div>
      <h2 className="text-center text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Welcome back!</h2>
      <p className="text-center text-sm text-gray-500 mb-8">Log in to your Tredira.io account</p>

      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 font-medium">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500 text-sm">{errors.email?.message}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 font-medium">Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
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
                <FormMessage className="text-red-500 text-sm">{errors.password?.message}</FormMessage>
              </FormItem>
            )}
          />
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember-me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 text-gray-700">Remember me</label>
            </div>
            <a href="#" className="text-blue-600 hover:underline">Forgot password?</a>
          </div>
          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-200 disabled:opacity-50"
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </Button>
        </form>
      </Form>
      <div className="mt-2 text-center">
        <span className="text-gray-600 text-sm">Don&apos;t have an account?</span>
        <Link
          href="/register"
          className="ml-2 text-blue-600 font-semibold hover:underline transition-colors"
        >
          Register
        </Link>
      </div>
    </div>
  );
}
