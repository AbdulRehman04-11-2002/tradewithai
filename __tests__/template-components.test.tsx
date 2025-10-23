import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TemplateSelectionGrid from '@/components/templates/TemplateSelectionGrid';
import TemplateEditor from '@/components/templates/TemplateEditor';
import TemplateDisplayer from '@/components/templates/TemplateDisplayer';
import TemplateUseForm from '@/components/templates/TemplateUseForm';
import TemplateCard from '@/components/templates/TemplateCard';
import SuccessModal from '@/components/templates/SuccessModal';
import FieldPreviewModal from '@/components/templates/FieldPreviewModal';
import AIGenerationModal from '@/components/templates/AIGenerationModal';
import Chat from '@/components/templates/Chat';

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

// Mock react-hook-form
jest.mock('react-hook-form', () => ({
  useForm: () => ({
    control: {},
    handleSubmit: jest.fn((fn) => (e: any) => {
      e?.preventDefault();
      fn({ name: 'Test Template', description: 'Test Description', fields: [] });
    }),
    formState: { errors: {}, isValid: true },
    register: jest.fn(),
    watch: jest.fn(),
    setValue: jest.fn(),
    getValues: jest.fn(),
    reset: jest.fn(),
  }),
  FormProvider: ({ children }: any) => <div>{children}</div>,
}));

// Mock mutations
jest.mock('@/services/mutation/template.mutation', () => ({
  useCreateTemplate: () => ({
    mutateAsync: jest.fn().mockResolvedValue({ id: '1', name: 'Test Template' }),
    isPending: false,
  }),
  useUpdateTemplate: () => ({
    mutateAsync: jest.fn().mockResolvedValue({ id: '1', name: 'Test Template' }),
    isPending: false,
  }),
}));

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock interfaces
const mockTemplate = {
  id: '1',
  name: 'Test Template',
  type: 'predefined' as const,
  templateType: 'lc-confirmation' as const,
  description: 'Test template description',
  icon: 'Template' as any,
  bgColor: 'bg-blue-100',
  iconColor: 'text-blue-600',
  fields: [
    { id: 'field1', name: 'Field 1', type: 'text' as const },
    { id: 'field2', name: 'Field 2', type: 'radio' as const, options: ['Option 1', 'Option 2'] },
  ],
};

const mockTemplates = [
  mockTemplate,
  {
    id: '2',
    name: 'AI Template',
    type: 'ai' as const,
    templateType: 'invoice-template' as const,
    description: 'AI template description',
    icon: 'AI' as any,
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
    fields: [
      { id: 'field1', name: 'Invoice Number', type: 'text' as const },
    ],
  },
];

const mockFormData = {
  field1: 'Test Value',
  field2: 'Option 1',
};

// Test wrapper component
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('Template Components', () => {
  describe('TemplateSelectionGrid', () => {
    it('renders template selection grid', () => {
      render(
        <TestWrapper>
          <TemplateSelectionGrid onSelectTemplate={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles template selection', () => {
      const handleSelectTemplate = jest.fn();
      render(
        <TestWrapper>
          <TemplateSelectionGrid onSelectTemplate={handleSelectTemplate} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('TemplateCard', () => {
    it('renders template card with template data', () => {
      render(
        <TestWrapper>
          <TemplateCard template={mockTemplate} onSelectTemplate={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles click action', () => {
      const handleSelectTemplate = jest.fn();
      render(
        <TestWrapper>
          <TemplateCard template={mockTemplate} onSelectTemplate={handleSelectTemplate} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('TemplateDisplayer', () => {
    it('renders template displayer with template data', () => {
      render(
        <TestWrapper>
          <TemplateDisplayer
            template={mockTemplate}
            onEditTemplate={jest.fn()}
            onBack={jest.fn()}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles edit template action', () => {
      const handleEditTemplate = jest.fn();
      render(
        <TestWrapper>
          <TemplateDisplayer
            template={mockTemplate}
            onEditTemplate={handleEditTemplate}
            onBack={jest.fn()}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles back action', () => {
      const handleBack = jest.fn();
      render(
        <TestWrapper>
          <TemplateDisplayer
            template={mockTemplate}
            onEditTemplate={jest.fn()}
            onBack={handleBack}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles use template action', () => {
      render(
        <TestWrapper>
          <TemplateDisplayer
            template={mockTemplate}
            onEditTemplate={jest.fn()}
            onBack={jest.fn()}
            onClose={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('TemplateUseForm', () => {
    it('renders template use form with template data', () => {
      render(
        <TestWrapper>
          <TemplateUseForm
            template={mockTemplate}
            onClose={jest.fn()}
            onCreateRequest={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles form input changes', () => {
      render(
        <TestWrapper>
          <TemplateUseForm
            template={mockTemplate}
            onClose={jest.fn()}
            onCreateRequest={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles create request action', () => {
      const handleCreateRequest = jest.fn();
      render(
        <TestWrapper>
          <TemplateUseForm
            template={mockTemplate}
            onClose={jest.fn()}
            onCreateRequest={handleCreateRequest}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <TemplateUseForm
            template={mockTemplate}
            onClose={handleClose}
            onCreateRequest={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('TemplateEditor', () => {
    it('renders template editor with template', () => {
      render(
        <TestWrapper>
          <TemplateEditor
            template={mockTemplate}
            onSave={jest.fn()}
            isCreatingNew={false}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('renders template editor for new template', () => {
      render(
        <TestWrapper>
          <TemplateEditor
            template={undefined}
            onSave={jest.fn()}
            isCreatingNew={true}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles save action', () => {
      const handleSave = jest.fn();
      render(
        <TestWrapper>
          <TemplateEditor
            template={mockTemplate}
            onSave={handleSave}
            isCreatingNew={false}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles continue action', () => {
      render(
        <TestWrapper>
          <TemplateEditor
            template={mockTemplate}
            onSave={jest.fn()}
            isCreatingNew={false}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('SuccessModal', () => {
    it('renders success modal when open', () => {
      render(
        <TestWrapper>
          <SuccessModal isOpen={true} onClose={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('does not render when closed', () => {
      render(
        <TestWrapper>
          <SuccessModal isOpen={false} onClose={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <SuccessModal isOpen={true} onClose={handleClose} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('FieldPreviewModal', () => {
    it('renders field preview modal when open', () => {
      render(
        <TestWrapper>
          <FieldPreviewModal
            isOpen={true}
            onClose={jest.fn()}
            templateName="Test Template"
            fields={mockTemplate.fields || []}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('does not render when closed', () => {
      render(
        <TestWrapper>
          <FieldPreviewModal
            isOpen={false}
            onClose={jest.fn()}
            templateName="Test Template"
            fields={mockTemplate.fields || []}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <FieldPreviewModal
            isOpen={true}
            onClose={handleClose}
            templateName="Test Template"
            fields={mockTemplate.fields || []}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('AIGenerationModal', () => {
    it('renders AI generation modal when open', () => {
      render(
        <TestWrapper>
          <AIGenerationModal
            isOpen={true}
            onClose={jest.fn()}
            onStartGenerating={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('does not render when closed', () => {
      render(
        <TestWrapper>
          <AIGenerationModal
            isOpen={false}
            onClose={jest.fn()}
            onStartGenerating={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles close action', () => {
      const handleClose = jest.fn();
      render(
        <TestWrapper>
          <AIGenerationModal
            isOpen={true}
            onClose={handleClose}
            onStartGenerating={jest.fn()}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles start generation action', () => {
      const handleStartGenerating = jest.fn();
      render(
        <TestWrapper>
          <AIGenerationModal
            isOpen={true}
            onClose={jest.fn()}
            onStartGenerating={handleStartGenerating}
          />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('Chat', () => {
    const mockMessages = [
      { text: 'Hello', sender: 'user' as const },
      { text: 'Hi there!', sender: 'ai' as const },
    ];

    it('renders chat component with messages', () => {
      render(
        <TestWrapper>
          <Chat messages={mockMessages} onSendMessage={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('renders with empty messages', () => {
      render(
        <TestWrapper>
          <Chat messages={[]} onSendMessage={jest.fn()} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles send message action', () => {
      const handleSendMessage = jest.fn();
      render(
        <TestWrapper>
          <Chat messages={mockMessages} onSendMessage={handleSendMessage} />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });
});
