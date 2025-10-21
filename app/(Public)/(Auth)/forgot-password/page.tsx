'use client'

import React from 'react'
import ForgotPasswordForm from '@/components/forms/auth/forgot-password/forgot-password.form'

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-[#f6f6f9] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <ForgotPasswordForm/>
    </div>
  )
}
