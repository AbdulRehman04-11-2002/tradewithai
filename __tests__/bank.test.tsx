import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AddBankModal from '@/components/modals/AddBankModal';
import ContactDetailsModal from '@/components/modals/ContactDetailsModal';
import { Bank } from '@/services/interface/bank/bank.interface';

// Mock data
const mockBank: Bank = {
  id: '1',
  country: 'United States',
  city: 'New York',
  name: 'Bank of America',
  swiftCode: 'BOFAUS3N',
  type: 'CONFIRMING',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  contacts: [
    {
      id: '1',
      name: 'John Doe',
      phone: '+1234567890',
      email: 'john@bank.com',
      bankId: '1',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '2',
      name: 'Jane Smith',
      phone: '+1234567891',
      email: 'jane@bank.com',
      bankId: '1',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    }
  ]
};

// Mock hooks
jest.mock('@/services/mutation/bank.mutation', () => ({
  useCreateBank: () => ({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  }),
}));

jest.mock('@/services/query/bank.query', () => ({
  useBanks: () => ({
    data: [mockBank],
    isLoading: false,
    error: null,
  }),
}));

// Test wrapper
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

describe('Bank Module', () => {
  describe('AddBankModal', () => {
    it('renders modal correctly', () => {
      const onClose = jest.fn();
      
      render(
        <TestWrapper>
          <AddBankModal isOpen={true} onClose={onClose} />
        </TestWrapper>
      );

      expect(screen.getByText('Add Bank')).toBeInTheDocument();
      expect(screen.getByText('Choose Bank Type')).toBeInTheDocument();
      expect(screen.getByText('Add')).toBeInTheDocument();
    });

    it('closes modal when close button is clicked', () => {
      const onClose = jest.fn();
      
      render(
        <TestWrapper>
          <AddBankModal isOpen={true} onClose={onClose} />
        </TestWrapper>
      );

      // Find the close button (X button) - it should be the first button
      const buttons = screen.getAllByRole('button');
      const closeButton = buttons[0]; // First button is the close button
      fireEvent.click(closeButton);
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe('ContactDetailsModal', () => {
    it('renders bank details correctly', () => {
      const onClose = jest.fn();
      
      render(
        <TestWrapper>
          <ContactDetailsModal isOpen={true} onClose={onClose} bankData={mockBank} />
        </TestWrapper>
      );

      expect(screen.getByText('Bank Details')).toBeInTheDocument();
      expect(screen.getByText('Contacts')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument(); // Contact count
      
      // Check contact details
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('john@bank.com')).toBeInTheDocument();
      expect(screen.getByText('+1234567890')).toBeInTheDocument();
      
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      expect(screen.getByText('jane@bank.com')).toBeInTheDocument();
      expect(screen.getByText('+1234567891')).toBeInTheDocument();
    });

    it('handles empty contacts array', () => {
      const onClose = jest.fn();
      const bankWithoutContacts = { ...mockBank, contacts: [] };
      
      render(
        <TestWrapper>
          <ContactDetailsModal isOpen={true} onClose={onClose} bankData={bankWithoutContacts} />
        </TestWrapper>
      );

      expect(screen.getByText('Bank Details')).toBeInTheDocument();
      expect(screen.getByText('Contacts')).toBeInTheDocument();
      expect(screen.getByText('0')).toBeInTheDocument(); // Contact count
    });

    it('handles null bank data', () => {
      const onClose = jest.fn();
      
      render(
        <TestWrapper>
          <ContactDetailsModal isOpen={true} onClose={onClose} bankData={null} />
        </TestWrapper>
      );

      // Should not render anything when bankData is null
      expect(screen.queryByText('Bank Details')).not.toBeInTheDocument();
    });

    it('closes modal when close button is clicked', () => {
      const onClose = jest.fn();
      
      render(
        <TestWrapper>
          <ContactDetailsModal isOpen={true} onClose={onClose} bankData={mockBank} />
        </TestWrapper>
      );

      // Find the close button (X button) - it should be the first button
      const buttons = screen.getAllByRole('button');
      const closeButton = buttons[0]; // First button is the close button
      fireEvent.click(closeButton);
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe('Integration Tests', () => {
    it('bank details modal displays correct contact information', () => {
      const onClose = jest.fn();
      
      render(
        <TestWrapper>
          <ContactDetailsModal isOpen={true} onClose={onClose} bankData={mockBank} />
        </TestWrapper>
      );

      // Verify all contact information is displayed
      const contacts = mockBank.contacts;
      contacts.forEach(contact => {
        expect(screen.getByText(contact.name)).toBeInTheDocument();
        expect(screen.getByText(contact.email)).toBeInTheDocument();
        expect(screen.getByText(contact.phone)).toBeInTheDocument();
      });
    });
  });
});
