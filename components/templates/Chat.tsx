import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from 'lucide-react';

interface ChatComponentProps {
  onSendMessage: (message: string) => void;
  messages: { text: string; sender: 'user' | 'ai' }[];
}

const ChatComponent: React.FC<ChatComponentProps> = ({ onSendMessage, messages }) => {
  const [inputMessage, setInputMessage] = React.useState('');
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(scrollToBottom, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage);
      setInputMessage('');
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 p-4 ">
        {messages.length === 0 ? (
          <div className="flex justify-center items-center h-full text-gray-500">
            ...
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-3 rounded-lg shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-800 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex-shrink-0 p-0 border-t border-gray-200">
        <div className="relative flex items-center w-full max-w-2xl mx-auto">
          <Input
            type="text"
            placeholder="Write a prompt"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 pr-10 rounded-xl h-14 shadow-lg focus:ring-blue-500 focus:border-blue-500"
          />
          <Button
            type="submit"
            size="icon"
            onClick={handleSendMessage}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl w-9 h-9 bg-gray-200 hover:bg-blue-600"
          >
            <Send className="h-9 w-9 text-black" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatComponent;
