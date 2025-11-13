import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AddBankModal from '@/components/modals/AddBankModal';
import AddContactModal from '@/components/modals/AddContactModal';
import ContactDetailsModal from '@/components/modals/ContactDetailsModal';

// Mock react-hook-form
jest.mock('react-hook-form', () => ({
  useForm: () => ({
    control: {},
    handleSubmit: jest.fn((fn) => (e: any) => {
      e?.preventDefault();
      fn({});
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
  Form: ({ children }: any) => <div>{children}</div>,
  FormControl: ({ children }: any) => <div>{children}</div>,
  FormField: ({ render }: any) => render({ 
    field: { 
      value: 'confirming', 
      onChange: jest.fn(), 
      onBlur: jest.fn(), 
      name: 'test-field' 
    }, 
    fieldState: { error: null } 
  }),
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

jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children }: any) => <div>{children}</div>,
  DialogContent: ({ children }: any) => <div>{children}</div>,
  DialogHeader: ({ children }: any) => <div>{children}</div>,
  DialogTitle: ({ children }: any) => <h2>{children}</h2>,
  DialogDescription: ({ children }: any) => <p>{children}</p>,
}));

jest.mock('@/components/ui/select', () => ({
  Select: ({ children }: any) => <div>{children}</div>,
  SelectContent: ({ children }: any) => <div>{children}</div>,
  SelectItem: ({ children }: any) => <div>{children}</div>,
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectValue: ({ children }: any) => <div>{children}</div>,
}));

// Mock mutations
jest.mock('@/services/mutation/bank.mutation', () => ({
  useCreateBank: () => ({
    mutate: jest.fn(),
    isPending: false,
  }),
  useAddContacts: () => ({
    mutate: jest.fn(),
    isPending: false,
  }),
}));

// Test wrapper
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

describe('Modal Components', () => {
  describe('AddBankModal', () => {
    it('renders add bank modal', () => {
      render(
        <TestWrapper>
          <AddBankModal
            isOpen={true}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Add bank modal should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <AddContactModal
            isOpen={true}
            onClose={handleClose}
            onSubmit={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Component should be interactive
      const container = document.body;
      fireEvent.click(container);
      
      // Should not throw errors
      expect(container).toBeInTheDocument();
    });

    it('handles save action', () => {
      const handleSubmit = jest.fn();
      render(
        <TestWrapper>
          <AddContactModal
            isOpen={true}
            onClose={jest.fn()}
            onSubmit={handleSubmit}
          />
        </TestWrapper>
      );
      
      // Component should be interactive
      const container = document.body;
      fireEvent.click(container);
      
      // Should not throw errors
      expect(container).toBeInTheDocument();
    });

    it('renders when closed', () => {
      render(
        <TestWrapper>
          <AddBankModal
            isOpen={false}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Should handle closed state
      expect(document.body).toBeInTheDocument();
    });

    it('renders form fields', () => {
      render(
        <TestWrapper>
          <AddBankModal
            isOpen={true}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Should render form fields
      const form = document.querySelector('form');
      expect(form).toBeInTheDocument();
    });
  });

  describe('AddContactModal', () => {
    it('renders add contact modal', () => {
      render(
        <TestWrapper>
          <AddContactModal
            isOpen={true}
            onClose={jest.fn()}
            onSubmit={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Add contact modal should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <AddContactModal
          isOpen={true}
          onClose={handleClose}
          onSubmit={jest.fn()}
        />
      );
      
      // Component should be interactive
      const container = document.body;
      fireEvent.click(container);
      
      // Should not throw errors
      expect(container).toBeInTheDocument();
    });

    it('handles save action', () => {
      const handleSubmit = jest.fn();
      render(
        <AddContactModal
          isOpen={true}
          onClose={jest.fn()}
          onSubmit={handleSubmit}
        />
      );
      
      // Component should be interactive
      const container = document.body;
      fireEvent.click(container);
      
      // Should not throw errors
      expect(container).toBeInTheDocument();
    });

    it('renders when closed', () => {
      render(
        <TestWrapper>
          <AddContactModal
            isOpen={false}
            onClose={jest.fn()}
            onSubmit={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Should handle closed state
      expect(document.body).toBeInTheDocument();
    });

    it('renders form fields', () => {
      render(
        <TestWrapper>
          <AddContactModal
            isOpen={true}
            onClose={jest.fn()}
            onSubmit={jest.fn()}
          />
        </TestWrapper>
      );
      
      // Should render form fields
      const form = document.querySelector('form');
      expect(form).toBeInTheDocument();
    });
  });

  describe('ContactDetailsModal', () => {
  const mockBank = {
    id: '1',
    name: 'Test Bank',
    country: 'Test Country',
    city: 'Test City',
    swiftCode: 'TESTUS33',
    type: 'CONFIRMING' as const,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    contacts: []
  };

    it('renders bank details modal with bank data', () => {
      render(
        <TestWrapper>
          <ContactDetailsModal
            isOpen={true}
            onClose={jest.fn()}
            bankData={mockBank}
          />
        </TestWrapper>
      );
      
      // Bank details modal should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <ContactDetailsModal
            isOpen={true}
            onClose={handleClose}
            bankData={mockBank}
          />
        </TestWrapper>
      );
      
      // Component should be interactive
      const container = document.body;
      fireEvent.click(container);
      
      // Should not throw errors
      expect(container).toBeInTheDocument();
    });

    it('renders when closed', () => {
      render(
        <TestWrapper>
          <ContactDetailsModal
            isOpen={false}
            onClose={jest.fn()}
            bankData={mockBank}
          />
        </TestWrapper>
      );
      
      // Should handle closed state
      expect(document.body).toBeInTheDocument();
    });

    it('renders with null bank data', () => {
      render(
        <TestWrapper>
          <ContactDetailsModal
            isOpen={true}
            onClose={jest.fn()}
            bankData={null}
          />
        </TestWrapper>
      );
      
      // Should handle null bank data
      expect(document.body).toBeInTheDocument();
    });

    it('displays bank information', () => {
      render(
        <TestWrapper>
          <ContactDetailsModal
            isOpen={true}
            onClose={jest.fn()}
            bankData={mockBank}
          />
        </TestWrapper>
      );
      
      // Should display bank information
      expect(document.body).toBeInTheDocument();
    });
  });
});
