'use client'

import React from 'react'
import RegisterForm from '@/components/forms/auth/register/register.form'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <RegisterForm/>
    </div>
  )
}
