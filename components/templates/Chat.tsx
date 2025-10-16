import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Send, Bot, Sparkles, Star, AlertCircle, Paperclip, AlertTriangle } from 'lucide-react';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormField as FormFieldType } from '@/services/interface/ai/ai-chat.interface';
import { ChatMessage } from '@/store/chat.store';
import { chatInputSchema, ChatInputValues } from './chat.validation';

interface ChatComponentProps {
  onSendMessage: (message: string) => void;
  messages: ChatMessage[];
  isLoading?: boolean;
  isChatActive?: boolean;
}

const ChatComponent: React.FC<ChatComponentProps> = ({ 
  onSendMessage, 
  messages, 
  isLoading = false, 
  isChatActive = false 
}) => {
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const form = useForm<ChatInputValues>({
    resolver: yupResolver(chatInputSchema),
    defaultValues: {
      message: "",
    },
  });

  const { control, handleSubmit, reset, formState: { errors } } = form;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(scrollToBottom, [messages]);

  const onSubmit = (values: ChatInputValues) => {
    if (!isLoading) {
      onSendMessage(values.message);
      reset();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !isLoading) {
      event.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (!isLoading) {
      onSendMessage(suggestion);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f6f6f9]">
      {/* Header Section */}
      <div className="bg-[#f6f6f9] border border-[rgba(0,0,0,0.11)] px-14 py-5 flex-shrink-0">
        <div className="flex flex-col gap-1">
          <h1 className="text-[32px] font-bold text-[#32324d] leading-[40px]">
            Templates
          </h1>
          <p className="text-[16px] font-normal text-[#666687] leading-[24px]">
            Customize your template of your required product
          </p>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar relative">
        {!isChatActive ? (
          /* Initial State - AI Form Builder Welcome */
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-8 py-[50px]">
            {/* Content Container */}
            <div className="w-full max-w-[1073px] bg-[rgba(226,226,234,0.56)] rounded-[10px] px-8 py-[50px]">
              {/* Title */}
              <div className="flex flex-col items-center gap-3 mb-[26px]">
                <h2 className="text-[40px] font-semibold text-black leading-normal">
                  AI Form Builder
                </h2>
              </div>

              {/* Three Column Layout */}
              <div className="flex gap-6 w-full">
                {/* Column 1: Examples */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Examples Header Card */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5">
                    <div className="flex flex-col gap-5">
                      <div className="bg-[#f8f8f8] rounded-[90px] p-3 w-fit">
                        <Sparkles className="w-6 h-6 text-gray-700" />
                      </div>
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[18px] font-medium text-black leading-normal">
                          Examples
                        </h3>
                        <p className="text-[14px] font-normal text-[#919191] leading-[114.46%] underline decoration-solid">
                          Create a Letter of Credit application form for textile importers.
                        </p>
                      </div>
              </div>
            </div>

                  {/* Example Card 2 */}
                  <button
                    onClick={() => handleSuggestionClick("Design a form to collect invoice, bill of lading, and packing list from suppliers.")}
                    disabled={isLoading}
                    className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5 text-left hover:border-[#293fcc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <p className="text-[14px] font-normal text-[#919191] leading-[114.46%] underline decoration-solid">
                      Design a form to collect invoice, bill of lading, and packing list from suppliers.
                    </p>
                  </button>

                  {/* Example Card 3 */}
                <button
                    onClick={() => handleSuggestionClick("Build a form to evaluate multiple bank bids for an LC request.")}
                    disabled={isLoading}
                    className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5 text-left hover:border-[#293fcc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <p className="text-[14px] font-normal text-[#919191] leading-[138.5%] underline decoration-solid">
                      Build a form to evaluate multiple bank bids for an LC request.
                    </p>
                  </button>
                </div>

                {/* Column 2: Capabilities */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Capabilities Header Card */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5 h-[180px]">
                    <div className="flex flex-col gap-5">
                      <div className="bg-[#f8f8f8] rounded-[90px] p-3 w-fit">
                        <Star className="w-6 h-6 text-gray-700" />
                      </div>
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[18px] font-medium text-black leading-normal">
                          Capabilities
                        </h3>
                        <p className="text-[14px] font-normal text-[#919191] leading-normal">
                          How the AI Form Builder enhances user experience
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Capability Card 1 */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5">
                    <p className="text-[14px] font-normal text-[#919191] leading-[138.5%]">
                      Understands trade-specific prompts
                    </p>
                  </div>

                  {/* Capability Card 2 */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5 h-[71px]">
                    <p className="text-[14px] font-normal text-[#919191] leading-[138.5%]">
                      Generates fully editable, no-code forms
                    </p>
                  </div>

                  {/* Capability Card 3 */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5 h-[71px]">
                    <p className="text-[14px] font-normal text-[#919191] leading-[138.5%]">
                      Smart defaults like field validation, file type control
                    </p>
                  </div>
                </div>

                {/* Column 3: Limitations */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Limitations Header Card */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5 h-[180px]">
                    <div className="flex flex-col gap-5">
                      <div className="bg-[#f8f8f8] rounded-[90px] p-3 w-fit">
                        <AlertTriangle className="w-6 h-6 text-gray-700" />
                      </div>
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[18px] font-medium text-black leading-normal">
                          Limitations
                        </h3>
                        <p className="text-[14px] font-normal text-[#919191] leading-normal">
                          What users should be aware of
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Limitation Card 1 */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5">
                    <p className="text-[14px] font-normal text-[#919191] leading-[138.5%]">
                      AI output may need manual tweaking
                    </p>
                  </div>

                  {/* Limitation Card 2 */}
                  <div className="bg-white border-2 border-[#e7e7e7] rounded-[12px] px-6 py-5">
                    <p className="text-[14px] font-normal text-[#919191] leading-[138.5%]">
                      No real-time validation until preview mode
                    </p>
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="mt-[50px] w-full">
                <Form {...form}>
                  <form onSubmit={handleSubmit(onSubmit)} className="w-full">
                    <div className="border border-[#bbb2b2] rounded-[8px] bg-white">
                      <FormField
                        control={control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="flex items-center gap-2 px-4 py-3">
                                <Paperclip className="w-5 h-5 text-[#919191] flex-shrink-0" />
                                <input
                                  {...field}
                                  type="text"
                                  placeholder="Write a prompt"
                                  onKeyDown={handleKeyDown}
                                  disabled={isLoading}
                                  className="flex-1 text-[16px] text-[#919191] bg-transparent border-none outline-none placeholder:text-[#919191] disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                                <button
                                  type="submit"
                  disabled={isLoading}
                                  className="flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                                  <Send className="w-5 h-5 text-[#919191]" />
                </button>
                              </div>
                            </FormControl>
                            <FormMessage className="text-red-500 text-sm mt-1" />
                          </FormItem>
                        )}
                      />
                    </div>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        ) : (
          /* Chat Messages */
          <div className="flex flex-col items-center px-8 py-[50px] pb-[120px]">
            {/* Content Container */}
            <div className="w-full max-w-[1073px] bg-[rgba(226,226,234,0.56)] rounded-[10px] px-8 py-[50px]">
              {/* Title */}
              <div className="flex flex-col items-center gap-3 mb-[26px]">
                <h2 className="text-[40px] font-semibold text-black leading-normal">
                  AI Form Builder
                </h2>
              </div>

              {/* Chat Messages */}
              <div className="flex flex-col gap-6 mb-12">
            {messages.map((msg, index) => (
                  <div key={index} className="flex flex-col gap-4">
                    {msg.sender === 'user' ? (
                      /* User Message */
                      <div className="flex gap-4 items-end justify-end mb-8">
                        <div className="flex flex-col gap-2 items-end max-w-[700px]">
                          <p className="text-[18px] font-normal text-[#888888] text-right leading-normal">
                            {msg.text}
                          </p>
                        </div>
                        <div className="w-[41px] h-[41px] bg-white rounded-full flex items-center justify-center flex-shrink-0">
                          <img src="http://localhost:3845/assets/4f5225b6f86bb1083c1a2a6c7ee81977f37d8866.svg" alt="User" className="w-5 h-5" />
                        </div>
                      </div>
                    ) : (
                      /* AI Message */
                      <div className="flex gap-4 items-start">
                        <div className="w-[20px] h-[20px] flex items-center justify-center flex-shrink-0">
                          <img src="http://localhost:3845/assets/1d1309ade7a76ce194df87c25f85742d2a2ae1a8.svg" alt="AI" className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col gap-6 max-w-[660px]">
                          <div className="text-[18px] font-normal text-[rgba(0,0,0,0.56)] leading-[100.19%]">
                            <p className="mb-0">🤖 Example AI Output Description:</p>
                            <p className="mb-0">
                              Form Title:
                              <br />
                              📄 {msg.data?.formTemplateName || 'Form Template'}
                            </p>
                            <p className="mb-0">Fields Generated:</p>
                            <ol className="list-decimal">
                              {msg.data?.fields?.map((field: FormFieldType, fieldIndex: number) => (
                                <li key={fieldIndex} className="mb-0 ms-[27px]">
                                  <span>{field.label} – {field.fieldType.toLowerCase().replace('_', ' ')} input</span>
                                </li>
                              )) || (
                                <li className="mb-0 ms-[27px]">
                                  <span>No fields generated</span>
                                </li>
                              )}
                            </ol>
                            {msg.data?.additionalNotes && (
                              <p className="mb-0 mt-4">
                                Additional Notes: {msg.data.additionalNotes}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
                  <div className="flex gap-4 items-start mt-4">
                    <div className="w-[20px] h-[20px] flex items-center justify-center flex-shrink-0">
                      <img src="http://localhost:3845/assets/1d1309ade7a76ce194df87c25f85742d2a2ae1a8.svg" alt="AI" className="w-5 h-5" />
                  </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons - Only show if there are AI messages */}
              {messages.some(msg => msg.sender === 'ai') && (
                <div className="flex justify-start gap-4 mb-8">
                  <div className="flex gap-3">
                    <button className="bg-[#eeeeee] px-3 py-1.5 rounded-[8px] flex items-center gap-2.5">
                      <Star className="w-4 h-4 text-[#585858]" />
                      <span className="text-[14px] font-normal text-[#585858]">Improve</span>
                    </button>
                    <button className="bg-[#eeeeee] px-3 py-1.5 rounded-[8px] flex items-center gap-2.5">
                      <span className="w-4 h-4 text-[#585858]">📏</span>
                      <span className="text-[14px] font-normal text-[#585858]">Make longer</span>
                    </button>
                    <button className="bg-[#eeeeee] px-3 py-1.5 rounded-[8px] flex items-center gap-2.5">
                      <span className="w-4 h-4 text-[#585858]">📐</span>
                      <span className="text-[14px] font-normal text-[#585858]">Make shorter</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="w-full">
                <Form {...form}>
                  <form onSubmit={handleSubmit(onSubmit)} className="w-full">
                    <div className="border border-[#bbb2b2] rounded-[8px] bg-white">
                      <FormField
                        control={control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="flex items-center gap-2 px-4 py-3">
                                <Paperclip className="w-5 h-5 text-[#919191] flex-shrink-0" />
                                <input
                                  {...field}
                                  type="text"
                                  placeholder="Write a prompt"
                                  onKeyDown={handleKeyDown}
                                  disabled={isLoading}
                                  className="flex-1 text-[16px] text-[#919191] bg-transparent border-none outline-none placeholder:text-[#919191] disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                                <button
                                  type="submit"
                                  disabled={isLoading}
                                  className="flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <Send className="w-5 h-5 text-[#919191]" />
                                </button>
                              </div>
                            </FormControl>
                            <FormMessage className="text-red-500 text-sm mt-1" />
                          </FormItem>
                        )}
                      />
                    </div>
                  </form>
                </Form>
              </div>
            </div>
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatComponent;