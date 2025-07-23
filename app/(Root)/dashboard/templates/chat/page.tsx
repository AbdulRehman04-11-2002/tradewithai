'use client';

import React from 'react';
import { Star, AlertTriangle, Send } from 'lucide-react';
import ChatComponent from '@/components/templates/Chat';

export default function AIFormBuilderPage() {
  const [messages, setMessages] = React.useState<{ text: string; sender: 'user' | 'ai' }[]>([]);

  const isChatActive = messages.length > 0;

  const handleSendMessage = (message: string) => {
    setMessages((prevMessages) => [...prevMessages, { text: message, sender: 'user' }]);
    setTimeout(() => {
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: `AI response to: "${message}"`, sender: 'ai' },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans">
      <div className='p-4'>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Templates</h1>
        <p className="text-gray-600">Customize your template of your required product</p>
      </div>

      <div className="flex-1 flex flex-col p-6 overflow-hidden">
        <div className="bg-gray-200 rounded-xl shadow-lg p-6 flex-1 flex flex-col">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">AI Form Builder</h2>

          {!isChatActive && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 flex-shrink-0">
              <div className="bg-gray-50 rounded-lg p-5 shadow-sm border border-gray-200 flex flex-col items-start">
                <Star className="w-6 h-6 text-yellow-500 mb-3" />
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Examples</h3>
                <ul className="text-sm text-blue-700 space-y-2 list-none p-0">
                  <li>
                    <a href="#" className="hover:underline">Create a Letter of Credit application form for textile importers.</a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">Design a form to collect Invoice, bill of lading, and packing list from suppliers.</a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">Build a form to evaluate multiple bank bids for an LC request.</a>
                  </li>
                </ul>
              </div>

              {/* Capabilities Card */}
              <div className="bg-gray-50 rounded-lg p-5 shadow-sm border border-gray-200 flex flex-col items-start">
                <Star className="w-6 h-6 text-yellow-500 mb-3" />
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Capabilities</h3>
                <p className="text-sm text-gray-600 mb-3">How the AI Form Builder enhances user experience</p>
                <ul className="text-sm text-gray-700 space-y-2 list-none p-0">
                  <li>Understands trade-specific prompts</li>
                  <li>Generates fully editable, no-code forms</li>
                  <li>Smart defaults like field validation, file type control</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-5 shadow-sm border border-gray-200 flex flex-col items-start">
                <AlertTriangle className="w-6 h-6 text-red-500 mb-3" />
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Limitations</h3>
                <p className="text-sm text-gray-600 mb-3">What users should be aware of</p>
                <ul className="text-sm text-gray-700 space-y-2 list-none p-0">
                  <li>AI output may need manual tweaking</li>
                  <li>No real-time validation until preview mode</li>
                </ul>
              </div>
            </div>
          )}

          <div className="flex-1 min-h-0 ">
            <ChatComponent onSendMessage={handleSendMessage} messages={messages} />
          </div>
        </div>
      </div>
    </div>
  );
}
