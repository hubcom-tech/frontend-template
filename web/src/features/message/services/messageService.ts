import { AxiosResponse } from 'axios';
import { ConversationId, GetChatMessagesRequest, SendMessage, MessageData } from '../types';
import axiosService from '@/lib/axios';
import { NEXT_PUBLIC_TENANT_ID } from '@/lib/env';

const API_URL = '/api/v1/ChatMessage';
const API_CONVERSATION_URL = '/api/v1/ChatConversation';

// In case NEXT_PUBLIC_HUB_URL is provided, we prefix the API calls with it.
// Otherwise it defaults to empty string, making relative calls.
const HUB_URL = process.env.NEXT_PUBLIC_HUB_URL || '';

export const messageServices = {
  getChatMessages: async (params: GetChatMessagesRequest): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.get(`${HUB_URL}${API_URL}`, { params });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  postAnonymousChatConversationId: async (
    requestBody: ConversationId | {},
  ): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(
        `${HUB_URL}${API_CONVERSATION_URL}/anonymous/merge/${NEXT_PUBLIC_TENANT_ID}`,
        requestBody,
      );
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  joinChatConversation: async (id: string): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(`${HUB_URL}${API_CONVERSATION_URL}/${id}/leave`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  leaveChatConversation: async (id: string): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(`${HUB_URL}${API_CONVERSATION_URL}/${id}/leave`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  readConversation: async (id: string): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(`${HUB_URL}${API_CONVERSATION_URL}/${id}/read`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  typingConversation: async (id: string): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(`${HUB_URL}${API_CONVERSATION_URL}/${id}/typing`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  stopTypingConversation: async (id: string): Promise<AxiosResponse<any>> => {
    try {
      const response = await axiosService.post(`${HUB_URL}${API_CONVERSATION_URL}/${id}/stop-typing`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  postChatMessage: async (request: SendMessage): Promise<AxiosResponse<MessageData>> => {
    try {
      const response = await axiosService.post(`${HUB_URL}${API_URL}`, request);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};
