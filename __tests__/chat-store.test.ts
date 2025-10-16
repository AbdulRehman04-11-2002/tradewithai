import { renderHook, act } from '@testing-library/react';
import { useChatStore, ChatMessage } from '@/store/chat.store';

// Mock ChatResponse interface
const mockChatResponse = {
  analysis: 'Test analysis',
  formTemplateName: 'Test Form',
  description: 'Test description',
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
  additionalNotes: 'Test notes',
};

describe('Chat Store', () => {
  beforeEach(() => {
    // Reset store state before each test
    act(() => {
      useChatStore.getState().clearMessages();
    });
  });

  describe('Initial State', () => {
    it('has correct initial state', () => {
      const { result } = renderHook(() => useChatStore());

      expect(result.current.messages).toEqual([]);
      expect(result.current.isChatActive).toBe(false);
      expect(typeof result.current.addMessage).toBe('function');
      expect(typeof result.current.clearMessages).toBe('function');
    });
  });

  describe('addMessage', () => {
    it('adds a user message correctly', () => {
      const { result } = renderHook(() => useChatStore());
      const userMessage: ChatMessage = {
        text: 'Hello',
        sender: 'user',
      };

      act(() => {
        result.current.addMessage(userMessage);
      });

      expect(result.current.messages).toHaveLength(1);
      expect(result.current.messages[0]).toEqual(userMessage);
      expect(result.current.isChatActive).toBe(true);
    });

    it('adds an AI message correctly', () => {
      const { result } = renderHook(() => useChatStore());
      const aiMessage: ChatMessage = {
        text: 'Hello! How can I help you?',
        sender: 'ai',
        data: mockChatResponse,
      };

      act(() => {
        result.current.addMessage(aiMessage);
      });

      expect(result.current.messages).toHaveLength(1);
      expect(result.current.messages[0]).toEqual(aiMessage);
      expect(result.current.isChatActive).toBe(true);
    });

    it('adds multiple messages correctly', () => {
      const { result } = renderHook(() => useChatStore());
      const messages: ChatMessage[] = [
        { text: 'Hello', sender: 'user' },
        { text: 'Hi there!', sender: 'ai' },
        { text: 'How are you?', sender: 'user' },
      ];

      act(() => {
        messages.forEach(message => {
          result.current.addMessage(message);
        });
      });

      expect(result.current.messages).toHaveLength(3);
      expect(result.current.messages).toEqual(messages);
      expect(result.current.isChatActive).toBe(true);
    });

    it('maintains message order', () => {
      const { result } = renderHook(() => useChatStore());
      const messages: ChatMessage[] = [
        { text: 'First', sender: 'user' },
        { text: 'Second', sender: 'ai' },
        { text: 'Third', sender: 'user' },
      ];

      act(() => {
        messages.forEach(message => {
          result.current.addMessage(message);
        });
      });

      expect(result.current.messages[0].text).toBe('First');
      expect(result.current.messages[1].text).toBe('Second');
      expect(result.current.messages[2].text).toBe('Third');
    });

    it('handles messages with data correctly', () => {
      const { result } = renderHook(() => useChatStore());
      const messageWithData: ChatMessage = {
        text: 'Here is your form',
        sender: 'ai',
        data: mockChatResponse,
      };

      act(() => {
        result.current.addMessage(messageWithData);
      });

      expect(result.current.messages[0].data).toEqual(mockChatResponse);
      expect(result.current.messages[0].data?.formTemplateName).toBe('Test Form');
      expect(result.current.messages[0].data?.fields).toHaveLength(2);
    });

    it('handles messages without data correctly', () => {
      const { result } = renderHook(() => useChatStore());
      const messageWithoutData: ChatMessage = {
        text: 'Simple message',
        sender: 'user',
      };

      act(() => {
        result.current.addMessage(messageWithoutData);
      });

      expect(result.current.messages[0].data).toBeUndefined();
    });
  });

  describe('clearMessages', () => {
    it('clears all messages', () => {
      const { result } = renderHook(() => useChatStore());
      
      // Add some messages first
      act(() => {
        result.current.addMessage({ text: 'Message 1', sender: 'user' });
        result.current.addMessage({ text: 'Message 2', sender: 'ai' });
      });

      expect(result.current.messages).toHaveLength(2);
      expect(result.current.isChatActive).toBe(true);

      // Clear messages
      act(() => {
        result.current.clearMessages();
      });

      expect(result.current.messages).toEqual([]);
      expect(result.current.isChatActive).toBe(false);
    });

    it('handles clearing empty messages array', () => {
      const { result } = renderHook(() => useChatStore());

      act(() => {
        result.current.clearMessages();
      });

      expect(result.current.messages).toEqual([]);
      expect(result.current.isChatActive).toBe(false);
    });

    it('resets isChatActive to false when clearing', () => {
      const { result } = renderHook(() => useChatStore());
      
      // Add a message to make chat active
      act(() => {
        result.current.addMessage({ text: 'Test', sender: 'user' });
      });

      expect(result.current.isChatActive).toBe(true);

      // Clear messages
      act(() => {
        result.current.clearMessages();
      });

      expect(result.current.isChatActive).toBe(false);
    });
  });

  describe('isChatActive', () => {
    it('is false when no messages', () => {
      const { result } = renderHook(() => useChatStore());
      expect(result.current.isChatActive).toBe(false);
    });

    it('is true when messages exist', () => {
      const { result } = renderHook(() => useChatStore());

      act(() => {
        result.current.addMessage({ text: 'Test', sender: 'user' });
      });

      expect(result.current.isChatActive).toBe(true);
    });

    it('remains true with multiple messages', () => {
      const { result } = renderHook(() => useChatStore());

      act(() => {
        result.current.addMessage({ text: 'First', sender: 'user' });
        result.current.addMessage({ text: 'Second', sender: 'ai' });
      });

      expect(result.current.isChatActive).toBe(true);
    });

    it('becomes false when all messages are cleared', () => {
      const { result } = renderHook(() => useChatStore());

      act(() => {
        result.current.addMessage({ text: 'Test', sender: 'user' });
      });

      expect(result.current.isChatActive).toBe(true);

      act(() => {
        result.current.clearMessages();
      });

      expect(result.current.isChatActive).toBe(false);
    });
  });

  describe('State Immutability', () => {
    it('does not mutate original messages array', () => {
      const { result } = renderHook(() => useChatStore());
      const originalMessages = result.current.messages;

      act(() => {
        result.current.addMessage({ text: 'Test', sender: 'user' });
      });

      expect(result.current.messages).not.toBe(originalMessages);
      expect(originalMessages).toEqual([]);
    });

    it('creates new array reference when adding messages', () => {
      const { result } = renderHook(() => useChatStore());
      
      act(() => {
        result.current.addMessage({ text: 'First', sender: 'user' });
      });

      const firstMessages = result.current.messages;

      act(() => {
        result.current.addMessage({ text: 'Second', sender: 'ai' });
      });

      expect(result.current.messages).not.toBe(firstMessages);
      expect(result.current.messages).toHaveLength(2);
    });
  });

  describe('Complex Scenarios', () => {
    it('handles rapid message additions', () => {
      const { result } = renderHook(() => useChatStore());
      const messages: ChatMessage[] = Array.from({ length: 10 }, (_, i) => ({
        text: `Message ${i}`,
        sender: i % 2 === 0 ? 'user' : 'ai',
      }));

      act(() => {
        messages.forEach(message => {
          result.current.addMessage(message);
        });
      });

      expect(result.current.messages).toHaveLength(10);
      expect(result.current.isChatActive).toBe(true);
    });

    it('handles alternating add and clear operations', () => {
      const { result } = renderHook(() => useChatStore());

      // Add messages
      act(() => {
        result.current.addMessage({ text: 'Message 1', sender: 'user' });
        result.current.addMessage({ text: 'Message 2', sender: 'ai' });
      });

      expect(result.current.messages).toHaveLength(2);

      // Clear messages
      act(() => {
        result.current.clearMessages();
      });

      expect(result.current.messages).toHaveLength(0);

      // Add more messages
      act(() => {
        result.current.addMessage({ text: 'Message 3', sender: 'user' });
      });

      expect(result.current.messages).toHaveLength(1);
      expect(result.current.isChatActive).toBe(true);
    });

    it('handles messages with complex data structures', () => {
      const { result } = renderHook(() => useChatStore());
      const complexMessage: ChatMessage = {
        text: 'Complex form generated',
        sender: 'ai',
        data: {
          analysis: 'Detailed analysis',
          formTemplateName: 'Complex Form',
          description: 'A complex form with many fields',
          fields: [
            { 
              key: 'fullName',
              label: 'Full Name', 
              fieldType: 'TEXT' as const,
              order: 1,
              width: 'full' as const,
              validations: []
            },
            { 
              key: 'emailAddress',
              label: 'Email Address', 
              fieldType: 'EMAIL' as const,
              order: 2,
              width: 'full' as const,
              validations: []
            },
            { 
              key: 'phoneNumber',
              label: 'Phone Number', 
              fieldType: 'TEL' as const,
              order: 3,
              width: 'full' as const,
              validations: []
            },
            { 
              key: 'dateOfBirth',
              label: 'Date of Birth', 
              fieldType: 'DATE' as const,
              order: 4,
              width: 'full' as const,
              validations: []
            },
            { 
              key: 'profilePicture',
              label: 'Profile Picture', 
              fieldType: 'FILE' as const,
              order: 5,
              width: 'full' as const,
              validations: []
            },
          ],
          additionalNotes: 'This form includes validation rules and custom styling',
        },
      };

      act(() => {
        result.current.addMessage(complexMessage);
      });

      expect(result.current.messages[0].data?.fields).toHaveLength(5);
      expect(result.current.messages[0].data?.fields?.[0].label).toBe('Full Name');
      expect(result.current.messages[0].data?.additionalNotes).toContain('validation rules');
    });
  });

  describe('Type Safety', () => {
    it('enforces correct message sender types', () => {
      const { result } = renderHook(() => useChatStore());

      // These should work
      act(() => {
        result.current.addMessage({ text: 'User message', sender: 'user' });
        result.current.addMessage({ text: 'AI message', sender: 'ai' });
      });

      expect(result.current.messages).toHaveLength(2);
      expect(result.current.messages[0].sender).toBe('user');
      expect(result.current.messages[1].sender).toBe('ai');
    });

    it('handles optional data field correctly', () => {
      const { result } = renderHook(() => useChatStore());

      act(() => {
        result.current.addMessage({ text: 'Message without data', sender: 'user' });
        result.current.addMessage({ 
          text: 'Message with data', 
          sender: 'ai', 
          data: mockChatResponse 
        });
      });

      expect(result.current.messages[0].data).toBeUndefined();
      expect(result.current.messages[1].data).toBeDefined();
    });
  });
});
