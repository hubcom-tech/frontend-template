import z from 'zod';
import {
  ChatMessageSchema,
  GetChatMessagesRequestSchema,
  GetChatMessagesResponseSchema,
  MessageTypeDTO,
  MemberRoleDTO,
  ChatMessageAction,
  ChatConversationAction,
  MessageStatusDTO,
  MessageDataSchema,
  MemberSchema,
  MemberDataSchema,
  WebSocketChatDataSchema,
  WebSocketConversationDataSchema,
  SendMessageSchema,
  ConversationIdSchema,
  MessageResponseDataSchema,
} from './schemas';

export type ChatMessage = z.infer<typeof ChatMessageSchema>;
export type GetChatMessagesRequest = z.infer<typeof GetChatMessagesRequestSchema>;
export type GetChatMessagesResponse = z.infer<typeof GetChatMessagesResponseSchema>;

export type MessageTypeDTOEnum = z.infer<typeof MessageTypeDTO>;
export type MemberRoleDTOEnum = z.infer<typeof MemberRoleDTO>;
export type ChatMessageActionEnum = z.infer<typeof ChatMessageAction>;
export type ChatConversationActionEnum = z.infer<typeof ChatConversationAction>;
export type MessageStatusDTOEnum = z.infer<typeof MessageStatusDTO>;

export type MessageData = z.infer<typeof MessageDataSchema>;
export type Member = z.infer<typeof MemberSchema>;
export type MemberData = z.infer<typeof MemberDataSchema>;
export type WebSocketChatData = z.infer<typeof WebSocketChatDataSchema>;
export type WebSocketConversationData = z.infer<typeof WebSocketConversationDataSchema>;

export type SendMessage = z.infer<typeof SendMessageSchema>;
export type ConversationId = z.infer<typeof ConversationIdSchema>;
export type MessageResponseData = z.infer<typeof MessageResponseDataSchema>;
