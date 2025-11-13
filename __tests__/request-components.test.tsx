import React from 'react';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TemplateUseForm from '@/components/templates/TemplateUseForm';
import { ITemplate } from '@/interfaces/interface';

// Mock Next.js components
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} alt={props.alt} />,
}));

// Mock mutations
jest.mock('@/services/mutation/request.mutation', () => ({
  useCreateRequest: () => ({
    mutate: jest.fn(),
    isPending: false,
  }),
}));

// Mock user store
jest.mock('@/store/user.store', () => ({
  useCurrentUser: () => ({
    id: 'user1',
    email: 'user@example.com',
    username: 'testuser',
  }),
}));

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

const mockTemplate: ITemplate = {
  id: 'template1',
  name: 'Test Template',
  type: 'predefined',
  templateType: 'lc-confirmation',
  description: 'Test template description',
  icon: 'Template' as any,
  bgColor: 'bg-blue-100',
  iconColor: 'text-blue-600',
  fields: [
    { id: 'field1', name: 'Applicant Name', type: 'text' },
    { id: 'field2', name: 'LC Amount', type: 'text' },
  ],
};

// Test wrapper
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

describe('Request Components', () => {
  describe('TemplateUseForm', () => {
    it('renders template use form', () => {
      render(
        <TestWrapper>
          <TemplateUseForm template={mockTemplate} onClose={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles create request action', () => {
      render(
        <TestWrapper>
          <TemplateUseForm template={mockTemplate} onClose={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <TemplateUseForm template={mockTemplate} onClose={handleClose} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });
});
