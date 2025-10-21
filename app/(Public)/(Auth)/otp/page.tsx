'use client'

import React from 'react'
import OTPForm from '@/components/forms/auth/otp/otp.form'

export default function OTPPage() {
  return (
    <div className="min-h-screen bg-[#f6f6f9] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <OTPForm/>
    </div>
  )
}
