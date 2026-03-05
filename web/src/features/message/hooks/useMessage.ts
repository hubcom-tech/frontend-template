import { useMutation, useQuery, UseMutationOptions, UseQueryOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { ConversationId, GetChatMessagesRequest, MessageData, SendMessage } from '../types';
import { messageServices } from '../services/messageService';

export const messageHooks = {
  useGetChatMessages: (
    params: GetChatMessagesRequest,
    options?: UseQueryOptions<AxiosResponse<any>, Error, AxiosResponse<any>>,
  ) => {
    const query = useQuery({
      queryKey: ['chat-messages', params],
      queryFn: () => messageServices.getChatMessages(params),
      enabled: !!params.chatConversationId,
      ...options,
    });
    return { ...query };
  },

  usePostAnonymousChatConversationId: (
    options?: UseMutationOptions<AxiosResponse<any>, Error, ConversationId | {}>,
  ) => {
    const mutation = useMutation({
      mutationKey: ['post-anonymous-chat-conversation'],
      mutationFn: (requestBody) => messageServices.postAnonymousChatConversationId(requestBody),
      ...options,
    });
    return { ...mutation };
  },

  useJoinChatConversation: (options?: UseMutationOptions<AxiosResponse<any>, Error, any>) => {
    const mutation = useMutation({
      mutationKey: ['join-chat-conversation'],
      mutationFn: (id) => messageServices.joinChatConversation(id),
      ...options,
    });
    return { ...mutation };
  },

  useLeaveChatConversation: (options?: UseMutationOptions<AxiosResponse<any>, Error, any>) => {
    const mutation = useMutation({
      mutationKey: ['leave-chat-conversation'],
      mutationFn: (id) => messageServices.leaveChatConversation(id),
      ...options,
    });
    return { ...mutation };
  },

  useReadConversation: (options?: UseMutationOptions<AxiosResponse<any>, Error, any>) => {
    const mutation = useMutation({
      mutationKey: ['read-chat-conversation'],
      mutationFn: (id) => messageServices.readConversation(id),
      ...options,
    });
    return { ...mutation };
  },

  useTypingConversation: (options?: UseMutationOptions<AxiosResponse<any>, Error, any>) => {
    const mutation = useMutation({
      mutationKey: ['typing-chat-conversation'],
      mutationFn: (id) => messageServices.typingConversation(id),
      ...options,
    });
    return { ...mutation };
  },

  useStopTypingConversation: (options?: UseMutationOptions<AxiosResponse<any>, Error, any>) => {
    const mutation = useMutation({
      mutationKey: ['stop-typing-chat-conversation'],
      mutationFn: (id) => messageServices.stopTypingConversation(id),
      ...options,
    });
    return { ...mutation };
  },

  usePostChatMessage: (options?: UseMutationOptions<AxiosResponse<any>, Error, any>) => {
    const mutation = useMutation({
      mutationKey: ['post-chat-message'],
      mutationFn: (request) => messageServices.postChatMessage(request),
      ...options,
    });
    return { ...mutation };
  },
};
