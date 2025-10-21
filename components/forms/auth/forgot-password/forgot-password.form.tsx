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
import { forgotPasswordSchema } from "./forgot-password.validation";
import Image from 'next/image';
import React from 'react';
import Link from "next/link";
import { useForgotPassword } from "@/services/mutation/auth.mutation";
import { ForgotPasswordPayload } from "@/services/interface/auth/auth.interface";
import { useRouter } from "next/navigation";

interface ForgotPasswordFormData {
  email: string;
}

export default function ForgotPasswordForm(): React.ReactNode {
  const forgotPasswordMutation = useForgotPassword();
  const router = useRouter();
  
  const form = useForm<ForgotPasswordFormData>({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const { control, handleSubmit, formState: { errors } } = form;

  const onSubmit = (values: ForgotPasswordFormData) => {
    const payload: ForgotPasswordPayload = {
      email: values.email,
    };
    // Store email in localStorage for OTP screen
    localStorage.setItem('forgotPasswordEmail', values.email);
    forgotPasswordMutation.mutate(payload);
  };

  // Redirect to OTP screen on success
  React.useEffect(() => {
    if (forgotPasswordMutation.isSuccess) {
      router.push('/otp');
    }
  }, [forgotPasswordMutation.isSuccess, router]);

  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-[4px] shadow-lg w-full max-w-lg mx-auto border border-[#eaeaef]">
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="absolute bg-[#293fcc] w-[60px] h-[60px] rounded-[3px]"></div>
          <Image 
            src="/assets/logo.svg" 
            alt="Logo" 
            width={51.342} 
            height={52} 
            className="relative z-10 ml-[5px] mt-[4px]" 
          />
        </div>
      </div>
      
      <h2 className="text-center text-[32px] font-normal text-[#32324d] mb-2" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '40px' }}>
        Forgot password?
      </h2>
      
      <p className="text-center text-[14px] text-[#101010] mb-8" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '24px' }}>
        Please enter your email we&apos;ll send a one-time password (OTP) to verify your identity.
      </p>

      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#32324d] font-medium text-[14px]" style={{ fontFamily: 'Roboto', fontWeight: 500 }}>
                  Password
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="h-10 px-4 rounded-[4px] border border-[#dcdce4] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc] transition duration-200 text-[14px] text-[#666687]" 
                    style={{ fontFamily: 'Roboto', fontWeight: 400 }}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500 text-sm">{errors.email?.message}</FormMessage>
              </FormItem>
            )}
          />
          
          <Button 
            type="submit" 
            className="w-full bg-[#293fcc] hover:bg-[#293fcc] text-white py-3 rounded-[4px] font-normal transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-[14px]" 
            style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '20px' }}
            disabled={forgotPasswordMutation.isPending || !form.formState.isValid}
          >
            {forgotPasswordMutation.isPending ? 'Sending...' : 'Login'}
          </Button>
        </form>
      </Form>
      
      <div className="mt-6 text-center">
        <span className="text-gray-600 text-sm">Remember your password?</span>
        <Link
          href="/login"
          className="ml-2 text-[#293fcc] font-semibold hover:underline transition-colors"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
