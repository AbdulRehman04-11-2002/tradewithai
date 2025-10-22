import {
  Form,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { otpSchema } from "./otp.validation";
import Image from 'next/image';
import React from 'react';
import { useVerifyOTP, useResendOTP } from "@/services/mutation/auth.mutation";
import { VerifyOTPPayload, ResendOTPPayload } from "@/services/interface/auth/auth.interface";

interface OTPFormData {
  otp: string;
}

export default function OTPForm(): React.ReactNode {
  const verifyOTPMutation = useVerifyOTP();
  const resendOTPMutation = useResendOTP();

  const form = useForm<OTPFormData>({
    resolver: yupResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const { control, handleSubmit, formState: { errors }, setValue, watch } = form;
  const otpValue = watch('otp');

  const onSubmit = (values: OTPFormData) => {
    const payload: VerifyOTPPayload = {
      otp: values.otp,
      email: localStorage.getItem('forgotPasswordEmail') || '', // Get email from localStorage
    };
    verifyOTPMutation.mutate(payload);
  };

  const handleResendOTP = () => {
    const email = localStorage.getItem('forgotPasswordEmail') || '';
    if (email) {
      const payload: ResendOTPPayload = {
        email: email,
      };
      resendOTPMutation.mutate(payload);
    }
  };

  // Get email from localStorage for display
  const userEmail = typeof window !== 'undefined' ? localStorage.getItem('forgotPasswordEmail') || 'User@ex.com' : 'User@ex.com';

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
        Enter OTP
      </h2>
      
      <p className="text-center text-[16px] text-[rgba(0,0,0,0.8)] mb-8" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '28px' }}>
        Enter the OTP that we have sent on your email{' '}
        <span className="text-black font-semibold">{userEmail}</span>
      </p>

      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={5}
                    value={field.value}
                    onChange={field.onChange}
                    containerClassName="gap-4"
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="w-14 h-14 text-xl font-semibold rounded-[12px] border-2 border-[#e1e1e1] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc]" />
                      <InputOTPSlot index={1} className="w-14 h-14 text-xl font-semibold rounded-[12px] border-2 border-[#e1e1e1] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc]" />
                      <InputOTPSlot index={2} className="w-14 h-14 text-xl font-semibold rounded-[12px] border-2 border-[#e1e1e1] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc]" />
                      <InputOTPSlot index={3} className="w-14 h-14 text-xl font-semibold rounded-[12px] border-2 border-[#e1e1e1] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc]" />
                      <InputOTPSlot index={4} className="w-14 h-14 text-xl font-semibold rounded-[12px] border-2 border-[#e1e1e1] focus:border-[#293fcc] focus:ring-1 focus:ring-[#293fcc]" />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <FormMessage className="text-red-500 text-sm text-center">{errors.otp?.message}</FormMessage>
              </FormItem>
            )}
          />
          
          <Button 
            type="submit" 
            className="w-full bg-[#293fcc] hover:bg-[#1e2a99] text-white py-3 rounded-[4px] font-normal transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-[14px] cursor-pointer" 
            style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '20px' }}
            disabled={verifyOTPMutation.isPending || otpValue.length !== 5}
          >
            {verifyOTPMutation.isPending ? 'Verifying...' : 'Verify OTP'}
          </Button>
        </form>
      </Form>
      
      <div className="mt-8 text-center">
        <p className="text-[#989898] text-[16px]" style={{ fontFamily: 'Roboto', fontWeight: 400, lineHeight: '20px' }}>
          Haven&apos;t got the code yet?{' '}
          <button
            onClick={handleResendOTP}
            disabled={resendOTPMutation.isPending}
            className="text-[#648ddb] underline hover:text-[#293fcc] transition-colors cursor-pointer"
            style={{ fontFamily: 'Roboto', fontWeight: 400 }}
          >
            {resendOTPMutation.isPending ? 'Sending...' : 'Resend code'}
          </button>
        </p>
      </div>
    </div>
  );
}
