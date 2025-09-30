import type { Message } from '../types';
import { generateUUID } from '../utils/uuid';

interface ChatAPIResponse {
  message: {
    role: 'assistant';
    content: string;
    timestamp: string;
    conversationEnded?: boolean;
  };
}

interface ChatAPIError {
  error: string;
  details?: string;
}

export class ChatService {
  private baseUrl: string;

  constructor() {
    // In development, use localhost. In production, use the current domain
    this.baseUrl = import.meta.env.DEV 
      ? 'http://localhost:8888' 
      : window.location.origin;
  }

  async sendMessage(messages: Message[], selectedModel?: string): Promise<Message> {
    try {
      // Convert messages to the format expected by the API
      const apiMessages = messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch(`${this.baseUrl}/.netlify/functions/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: apiMessages,
          ...(selectedModel && { model: selectedModel }),
        }),
      });

      if (!response.ok) {
        const errorData: ChatAPIError = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data: ChatAPIResponse = await response.json();
      
      return {
        id: generateUUID(),
        role: data.message.role,
        content: data.message.content,
        timestamp: new Date(data.message.timestamp),
        status: 'completed',
        ...(data.message.conversationEnded && { conversationEnded: true }),
      };
    } catch (error) {
      console.error('Chat service error:', error);
      throw error instanceof Error ? error : new Error('Unknown error occurred');
    }
  }
}

export const chatService = new ChatService();