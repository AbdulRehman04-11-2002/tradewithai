'use client'

import React from 'react'
import LoginForm from '@/components/forms/auth/login/login.form'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <LoginForm/>
    </div>
  )
}
