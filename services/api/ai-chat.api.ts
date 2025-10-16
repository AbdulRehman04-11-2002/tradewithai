import { ApiResponse } from "../interface";
import { ChatMessage, ChatResponse } from "../interface/ai/ai-chat.interface";
import axiosService from "../middleware/axios.middleware";
import Routes from "../routes/routes";

class AIChatApiService {

  async sendMessage(payload: ChatMessage): Promise<ChatResponse> {
    const response = await axiosService.post<ChatResponse>(Routes.AI.chat, payload);
    return response.data;
  }
}

export const aiChatService = new AIChatApiService();
