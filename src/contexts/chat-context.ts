import { createContext } from 'react';
import type { Message } from '../types';

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  hasConversationEnded: boolean;
}

export interface ChatContextType extends ChatState {
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  loadMessageHistory: () => void;
}

export const ChatContext = createContext<ChatContextType | undefined>(undefined);