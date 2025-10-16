import { create } from 'zustand';
import { ChatResponse } from '@/services/interface/ai/ai-chat.interface';

export interface ChatMessage {
  text: string;
  sender: 'user' | 'ai';
  data?: ChatResponse;
}

interface ChatStore {
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
  isChatActive: boolean;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isChatActive: false,
  
  addMessage: (message: ChatMessage) => {
    set((state) => ({
      messages: [...state.messages, message],
      isChatActive: true,
    }));
  },
  
  clearMessages: () => {
    set({
      messages: [],
      isChatActive: false,
    });
  },
}));
