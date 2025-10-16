'use client';

import React from 'react';
import ChatComponent from '@/components/templates/Chat';
import { useAIChatMutation } from '@/services/mutation/ai-chat.mutation';
import { useChatStore } from '@/store/chat.store';

export default function AIFormBuilderPage() {
  const { messages, addMessage, isChatActive } = useChatStore();
  const aiChatMutation = useAIChatMutation();

  const handleSendMessage = async (message: string) => {
    // Add user message
    addMessage({ text: message, sender: 'user' });
    
    // Call AI chat API
    const response = await aiChatMutation.mutateAsync({ message });
    
    // Add AI response
    addMessage({ 
      text: response.analysis, 
      sender: 'ai',
      data: response
    });
  };

  return (
    <div>
      <ChatComponent 
        onSendMessage={handleSendMessage} 
        messages={messages} 
        isLoading={aiChatMutation.isPending}
        isChatActive={isChatActive}
      />
    </div>
  );
}