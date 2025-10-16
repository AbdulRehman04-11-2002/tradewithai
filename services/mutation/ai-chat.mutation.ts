import { useMutation } from '@tanstack/react-query';
import { aiChatService } from '../api/ai-chat.api';
import { ChatMessage, ChatResponse } from '../interface/ai/ai-chat.interface';

export const useAIChatMutation = () => {
  return useMutation<ChatResponse, Error, ChatMessage>({
    mutationFn: (payload: ChatMessage) => aiChatService.sendMessage(payload),
    onError: (error) => {
      console.error('AI Chat error:', error);
    },
  });
};
