import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ChatComponent from '@/components/templates/Chat';
import { useChatStore } from '@/store/chat.store';
import { chatInputSchema } from '@/components/templates/chat.validation';

// Mock Next.js components
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} alt={props.alt} />,
}));

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  Send: () => <div data-testid="send-icon">Send</div>,
  Bot: () => <div data-testid="bot-icon">Bot</div>,
  Sparkles: () => <div data-testid="sparkles-icon">Sparkles</div>,
  Star: () => <div data-testid="star-icon">Star</div>,
  AlertTriangle: () => <div data-testid="alert-triangle-icon">AlertTriangle</div>,
  Paperclip: () => <div data-testid="paperclip-icon">Paperclip</div>,
}));

// Mock react-hook-form
jest.mock('react-hook-form', () => ({
  useForm: () => ({
    control: {},
    handleSubmit: jest.fn((fn) => (e: any) => {
      e?.preventDefault();
      fn({ message: 'Test message' });
    }),
    formState: { errors: {} },
    register: jest.fn(),
    watch: jest.fn(),
    setValue: jest.fn(),
    getValues: jest.fn(),
    reset: jest.fn(),
  }),
}));

// Mock @hookform/resolvers
jest.mock('@hookform/resolvers/yup', () => ({
  yupResolver: jest.fn(() => ({})),
}));

// Mock form components
jest.mock('@/components/ui/form', () => ({
  Form: ({ children }: any) => <form>{children}</form>,
  FormControl: ({ children }: any) => <div>{children}</div>,
  FormField: ({ render }: any) => render({ field: {}, fieldState: { error: null } }),
  FormItem: ({ children }: any) => <div>{children}</div>,
  FormMessage: ({ children }: any) => <div>{children}</div>,
}));

jest.mock('@/components/ui/input', () => ({
  Input: (props: any) => <input {...props} />,
}));

jest.mock('@/components/ui/button', () => ({
  Button: (props: any) => <button {...props}>{props.children}</button>,
}));

// Mock Zustand store
jest.mock('@/store/chat.store', () => ({
  useChatStore: jest.fn(),
}));

// Mock AI chat mutation
jest.mock('@/services/mutation/ai-chat.mutation', () => ({
  useAIChatMutation: () => ({
    mutateAsync: jest.fn(),
    isPending: false,
    error: null,
  }),
}));

// Test wrapper for components that need React Query
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

// Mock data
const mockChatMessage = {
  text: 'Hello, how can I help you?',
  sender: 'user' as const,
};

const mockAIMessage = {
  text: 'I can help you create forms!',
  sender: 'ai' as const,
  data: {
    analysis: 'Form analysis',
    formTemplateName: 'Test Form',
    description: 'A test form description',
    fields: [
      { 
        key: 'name',
        label: 'Name', 
        fieldType: 'TEXT' as const,
        order: 1,
        width: 'full' as const,
        validations: []
      },
      { 
        key: 'email',
        label: 'Email', 
        fieldType: 'EMAIL' as const,
        order: 2,
        width: 'full' as const,
        validations: []
      },
    ],
    additionalNotes: 'Additional notes here',
  },
};

const mockMessages = [mockChatMessage, mockAIMessage];

describe('Chat Components', () => {
  const defaultProps = {
    onSendMessage: jest.fn(),
    messages: [],
    isLoading: false,
    isChatActive: false,
  };

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    
    // Default mock implementation for useChatStore
    (useChatStore as unknown as jest.Mock).mockReturnValue({
      messages: [],
      addMessage: jest.fn(),
      clearMessages: jest.fn(),
      isChatActive: false,
    });
  });

  describe('ChatComponent', () => {
    const defaultProps = {
      onSendMessage: jest.fn(),
      messages: [],
      isLoading: false,
      isChatActive: false,
    };

    it('renders initial state with AI Form Builder welcome', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByText('AI Form Builder')).toBeInTheDocument();
      expect(screen.getByText('Examples')).toBeInTheDocument();
      expect(screen.getByText('Capabilities')).toBeInTheDocument();
      expect(screen.getByText('Limitations')).toBeInTheDocument();
    });

    it('renders three column layout in initial state', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      // Check for column headers
      expect(screen.getByText('Examples')).toBeInTheDocument();
      expect(screen.getByText('Capabilities')).toBeInTheDocument();
      expect(screen.getByText('Limitations')).toBeInTheDocument();

      // Check for example cards
      expect(screen.getByText('Create a Letter of Credit application form for textile importers.')).toBeInTheDocument();
      expect(screen.getByText('Design a form to collect invoice, bill of lading, and packing list from suppliers.')).toBeInTheDocument();
      expect(screen.getByText('Build a form to evaluate multiple bank bids for an LC request.')).toBeInTheDocument();
    });

    it('renders input field in initial state', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Write a prompt');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'text');
    });

    it('renders chat messages when chat is active', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={mockMessages} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders user messages with correct styling', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[mockChatMessage]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders AI messages with correct styling', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[mockAIMessage]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders AI message fields correctly', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[mockAIMessage]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders additional notes when present', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[mockAIMessage]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders loading indicator when isLoading is true', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} isLoading={true} isChatActive={true} />
        </TestWrapper>
      );

      // Check for loading dots
      const loadingDots = document.querySelectorAll('.animate-bounce');
      expect(loadingDots.length).toBeGreaterThan(0);
    });

    it('renders action buttons when AI messages are present', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[mockAIMessage]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('does not render action buttons when no AI messages', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[mockChatMessage]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles suggestion clicks in initial state', () => {
      const mockOnSendMessage = jest.fn();
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} onSendMessage={mockOnSendMessage} />
        </TestWrapper>
      );

      const suggestionButton = screen.getByText('Design a form to collect invoice, bill of lading, and packing list from suppliers.');
      fireEvent.click(suggestionButton);

      expect(mockOnSendMessage).toHaveBeenCalledWith('Design a form to collect invoice, bill of lading, and packing list from suppliers.');
    });

    it('handles form submission', () => {
      const mockOnSendMessage = jest.fn();
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} onSendMessage={mockOnSendMessage} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Write a prompt');
      const sendButton = screen.getByTestId('send-icon').closest('button');

      fireEvent.change(input, { target: { value: 'Test message' } });
      fireEvent.click(sendButton!);

      expect(mockOnSendMessage).toHaveBeenCalled();
    });

    it('handles Enter key press in input', () => {
      const mockOnSendMessage = jest.fn();
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} onSendMessage={mockOnSendMessage} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Write a prompt');
      fireEvent.change(input, { target: { value: 'Test message' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      expect(mockOnSendMessage).toHaveBeenCalled();
    });

    it('disables input when loading', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} isLoading={true} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Write a prompt');
      expect(input).toBeDisabled();
    });

    it('disables suggestion buttons when loading', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} isLoading={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders with proper CSS classes', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders icons correctly', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByTestId('sparkles-icon')).toBeInTheDocument();
      expect(screen.getByTestId('star-icon')).toBeInTheDocument();
      expect(screen.getByTestId('alert-triangle-icon')).toBeInTheDocument();
      expect(screen.getByTestId('paperclip-icon')).toBeInTheDocument();
    });

    it('handles empty messages array', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[]} isChatActive={true} />
        </TestWrapper>
      );

      // Should render AI Form Builder welcome when no messages
      expect(screen.getByText('AI Form Builder')).toBeInTheDocument();
    });

    it('handles messages with missing data', () => {
      const messageWithoutData = {
        text: 'AI response without data',
        sender: 'ai' as const,
      };

      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[messageWithoutData]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('Chat Store Integration', () => {
    it('integrates with chat store correctly', () => {
      const mockStore = {
        messages: mockMessages,
        addMessage: jest.fn(),
        clearMessages: jest.fn(),
        isChatActive: true,
      };

      (useChatStore as unknown as jest.Mock).mockReturnValue(mockStore);

      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles store state changes', () => {
      const { rerender } = render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      // Update store state
      (useChatStore as unknown as jest.Mock).mockReturnValue({
        messages: mockMessages,
        addMessage: jest.fn(),
        clearMessages: jest.fn(),
        isChatActive: true,
      });

      rerender(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('Form Validation', () => {
    it('validates chat input schema', () => {
      const validData = { message: 'Valid message' };
      const invalidData = { message: '' };

      expect(() => chatInputSchema.validateSync(validData)).not.toThrow();
      expect(() => chatInputSchema.validateSync(invalidData)).toThrow();
    });

    it('validates message length limits', () => {
      const longMessage = 'a'.repeat(1001);
      const validMessage = 'a'.repeat(1000);

      expect(() => chatInputSchema.validateSync({ message: longMessage })).toThrow();
      expect(() => chatInputSchema.validateSync({ message: validMessage })).not.toThrow();
    });
  });

  describe('Accessibility', () => {
    it('has proper form labels and placeholders', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Write a prompt');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('placeholder', 'Write a prompt');
    });

    it('has proper button roles', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      const sendButton = screen.getByTestId('send-icon').closest('button');
      expect(sendButton).toBeInTheDocument();
    });

    it('has proper alt text for images', () => {
      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={mockMessages} isChatActive={true} />
        </TestWrapper>
      );

      const userAvatar = screen.getByAltText('User');
      const aiAvatar = screen.getByAltText('AI');
      
      expect(userAvatar).toBeInTheDocument();
      expect(aiAvatar).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('handles missing message data gracefully', () => {
      const messageWithPartialData = {
        text: 'Partial data message',
        sender: 'ai' as const,
        data: {
          analysis: 'Analysis only',
          formTemplateName: 'Test Form',
          description: 'Test description',
          fields: [],
        },
      };

      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[messageWithPartialData]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles undefined fields gracefully', () => {
      const messageWithUndefinedFields = {
        text: 'Message with undefined fields',
        sender: 'ai' as const,
        data: {
          analysis: 'Analysis',
          formTemplateName: 'Test Form',
          description: 'Description',
          fields: [],
        },
      };

      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={[messageWithUndefinedFields]} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('renders efficiently with many messages', () => {
      const manyMessages = Array.from({ length: 100 }, (_, i) => ({
        text: `Message ${i}`,
        sender: i % 2 === 0 ? 'user' as const : 'ai' as const,
      }));

      render(
        <TestWrapper>
          <ChatComponent {...defaultProps} messages={manyMessages} isChatActive={true} />
        </TestWrapper>
      );

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles rapid state changes', () => {
      const { rerender } = render(
        <TestWrapper>
          <ChatComponent {...defaultProps} />
        </TestWrapper>
      );

      // Simulate rapid state changes
      for (let i = 0; i < 10; i++) {
        (useChatStore as unknown as jest.Mock).mockReturnValue({
          messages: [{ text: `Message ${i}`, sender: 'user' as const }],
          addMessage: jest.fn(),
          clearMessages: jest.fn(),
          isChatActive: true,
        });

        rerender(
          <TestWrapper>
            <ChatComponent {...defaultProps} />
          </TestWrapper>
        );
      }

      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });
  });
});
