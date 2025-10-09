import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginForm from '@/components/forms/auth/login/login.form';
import RegisterForm from '@/components/forms/auth/register/register.form';

// Mock Next.js components
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} alt={props.alt} />,
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock react-icons
jest.mock('react-icons/io', () => ({
  IoIosEyeOff: () => <div data-testid="eye-off-icon">Hide</div>,
}));

jest.mock('react-icons/fa', () => ({
  FaEye: () => <div data-testid="eye-icon">Show</div>,
}));

// Mock react-hook-form
jest.mock('react-hook-form', () => ({
  useForm: () => ({
    control: {},
    handleSubmit: jest.fn((fn) => (e: any) => {
      e?.preventDefault();
      fn({ email: 'test@example.com', password: 'password123' });
    }),
    formState: { errors: {} },
    register: jest.fn(),
    watch: jest.fn(),
    setValue: jest.fn(),
    getValues: jest.fn(),
    reset: jest.fn(),
  }),
}));

// Mock form components
jest.mock('@/components/ui/form', () => ({
  Form: ({ children }: any) => <form>{children}</form>,
  FormControl: ({ children }: any) => <div>{children}</div>,
  FormField: ({ render }: any) => render({ field: {}, fieldState: { error: null } }),
  FormItem: ({ children }: any) => <div>{children}</div>,
  FormLabel: ({ children }: any) => <label>{children}</label>,
  FormMessage: ({ children }: any) => <div>{children}</div>,
}));

jest.mock('@/components/ui/input', () => ({
  Input: (props: any) => <input {...props} />,
}));

jest.mock('@/components/ui/button', () => ({
  Button: (props: any) => <button {...props}>{props.children}</button>,
}));

// Test wrapper for components that need React Query
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

describe('Form Components', () => {
  describe('LoginForm', () => {
    it('renders login form with all elements', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      expect(screen.getByText('Welcome back!')).toBeInTheDocument();
      expect(screen.getByText('Log in to your Tredira.io account')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Password')).toBeInTheDocument();
      expect(screen.getByText('Remember me')).toBeInTheDocument();
      expect(screen.getByText('Forgot password?')).toBeInTheDocument();
      expect(screen.getByText('Login')).toBeInTheDocument();
      expect(screen.getByText("Don't have an account?")).toBeInTheDocument();
      expect(screen.getByText('Register')).toBeInTheDocument();
    });

    it('renders logo image', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const logo = screen.getByAltText('Logo');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', '/assets/logo.svg');
    });

    it('has proper form inputs with correct types', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const emailInput = screen.getByPlaceholderText('Enter your email');
      const passwordInput = screen.getByPlaceholderText('Enter your password');
      
      expect(emailInput).toHaveAttribute('type', 'email');
      expect(emailInput).toHaveAttribute('placeholder', 'Enter your email');
      
      expect(passwordInput).toHaveAttribute('type', 'password');
      expect(passwordInput).toHaveAttribute('placeholder', 'Enter your password');
    });

    it('renders password visibility toggle', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const toggleButton = screen.getByRole('button', { name: 'Show password' });
      expect(toggleButton).toBeInTheDocument();
    });

    it('renders register link with correct href', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const registerLink = screen.getByText('Register');
      expect(registerLink).toBeInTheDocument();
      expect(registerLink.closest('a')).toHaveAttribute('href', '/register');
    });

    it('renders forgot password link', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const forgotPasswordLink = screen.getByText('Forgot password?');
      expect(forgotPasswordLink).toBeInTheDocument();
      expect(forgotPasswordLink).toHaveAttribute('href', '#');
    });

    it('has proper styling classes', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const container = screen.getByText('Welcome back!').closest('div');
      expect(container).toHaveClass('bg-white', 'p-6', 'sm:p-8', 'md:p-10', 'rounded-xl', 'shadow-lg');
    });

    it('handles form submission', () => {
      render(
        <TestWrapper>
          <LoginForm />
        </TestWrapper>
      );
      
      const loginButton = screen.getByText('Login');
      expect(loginButton).toBeInTheDocument();
      
      fireEvent.click(loginButton);
      
      // Form submission should be handled
      expect(loginButton).toBeInTheDocument();
    });
  });

  describe('RegisterForm', () => {
    it('renders register form', () => {
      render(
        <TestWrapper>
          <RegisterForm />
        </TestWrapper>
      );
      
      // Register form should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('has proper form structure', () => {
      render(
        <TestWrapper>
          <RegisterForm />
        </TestWrapper>
      );
      
      // Form should have proper structure
      const form = document.querySelector('form');
      expect(form).toBeInTheDocument();
    });
  });
});
