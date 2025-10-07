/**
 * Shared types for Netlify Functions
 */

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  model?: string;
}

export interface ChatResponse {
  message: {
    role: 'assistant';
    content: string;
    timestamp: string;
    conversationEnded?: boolean;
  };
}

export interface ChatError {
  error: string;
  details?: string;
  model?: string;
  suggestion?: string;
  timestamp?: string;
}
