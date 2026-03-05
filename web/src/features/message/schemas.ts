import { baseRequestSchema } from '@/shared/common.schemas';
import z from 'zod';

// --- Enums ---
export const MessageTypeDTO = z.nativeEnum({
  RichText: 0,
  JsonProducts: 1,
});

export const MemberRoleDTO = z.nativeEnum({
  User: 0,
  Instructor: 1,
  Assistant: 2,
  Function: 3,
});

export const ChatMessageAction = z.nativeEnum({
  None: 0,
  NewMessage: 1,
  ModifyMessage: 2,
  DeleteMessage: 3,
});

export const ChatConversationAction = z.nativeEnum({
  None: 0,
  MemberJoinConversation: 1,
  MemberLeaveConversation: 2,
  MemberReadConversation: 3,
  MemberTypingMessage: 4,
  MemberStopTypingMessage: 5,
});

export const MessageStatusDTO = z.nativeEnum({
  None: 0,
  Sending: 1,
  Delivered: 2,
  Read: 3,
});

// --- Entities ---
export const ChatMessageSchema = z
  .object({
    id: z.string().optional(),
    chatConversationId: z.string().optional(),
    content: z.string().optional(),
    createdDate: z.string().optional(),
  })
  .catchall(z.any());

export const MessageDataSchema = z.object({
  id: z.string(),
  createdTimestamp: z.number(),
  chatConversationId: z.string(),
  richTextMessage: z.string(),
  memberRole: MemberRoleDTO,
  createdBy: z.string().nullable(),
  messageType: MessageTypeDTO,
  messageStatus: MessageStatusDTO.optional(),
});

export const MemberSchema = z.object({
  chatMemberId: z.string(),
  memberType: z.number(),
  memberRole: z.number(),
  memberName: z.string(),
});

export const MemberDataSchema = z.object({
  members: z.array(MemberSchema),
});

export const WebSocketChatDataSchema = z.object({
  action: ChatConversationAction,
  chatConversationId: z.string(),
  updatedTicks: z.number(),
  data: MessageDataSchema,
  requestId: z.string(),
});

export const WebSocketConversationDataSchema = z.object({
  action: ChatConversationAction,
  chatConversationId: z.string(),
  updatedTicks: z.number(),
  data: MemberDataSchema,
  requestId: z.string(),
});

// --- Requests & Responses ---
export const GetChatMessagesRequestSchema = baseRequestSchema.extend({
  chatConversationId: z.string(),
});

export const GetChatMessagesResponseSchema = z.object({
  items: z.array(ChatMessageSchema), // Or array of MessageDataSchema depending on API implementation details you eventually map
  totalCount: z.number(),
});

export const SendMessageSchema = z.object({
  messageId: z.string().optional(),
  chatConversationId: z.string(),
  richTextMessage: z.string(),
  memberRole: z.number(),
});

export const ConversationIdSchema = z.object({
  chatConversationId: z.string(),
});

export const MessageResponseDataSchema = z.object({
  totalCount: z.number(),
  items: z.array(MessageDataSchema),
});
