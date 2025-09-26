import { useReducer, useEffect, useContext } from 'react';
import type { ReactNode } from 'react';
import type { Message } from '../types';
import { chatService } from '../services/chatService';
import { storageService } from '../services/storageService';
import { ChatContext, type ChatContextType } from './chat-context';
import { ModelSelectionContext } from './model-selection-context';

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

type ChatAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_MESSAGES'; payload: Message[] }
  | { type: 'CLEAR_MESSAGES' };

const initialState: ChatState = {
  messages: [],
  isLoading: false,
  error: null,
};

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'CLEAR_MESSAGES':
      return { ...state, messages: [], error: null };
    default:
      return state;
  }
}

interface ChatProviderProps {
  children: ReactNode;
}

export default function ChatProvider({ children }: ChatProviderProps) {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const modelContext = useContext(ModelSelectionContext);

  // Load messages from sessionStorage on mount
  useEffect(() => {
    loadMessageHistory();
  }, []);

  // Save messages to sessionStorage whenever messages change
  useEffect(() => {
    if (state.messages.length > 0) {
      storageService.saveMessages(state.messages);
    }
  }, [state.messages]);

  const loadMessageHistory = () => {
    try {
      const messages = storageService.loadMessages();
      dispatch({ type: 'SET_MESSAGES', payload: messages });
    } catch (error) {
      console.error('Failed to load message history:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load message history' });
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim() || state.isLoading) return;

    dispatch({ type: 'SET_ERROR', payload: null });
    
    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      content: content.trim(),
      role: 'user',
      timestamp: new Date(),
      status: 'completed',
    };
    
    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      // Get current messages including the new user message
      const currentMessages = [...state.messages, userMessage];
      
      // Send to API with selected model
      const selectedModel = modelContext?.selectedModel || 'deepseek-ai/DeepSeek-V3-0324'; // fallback to default
      const assistantMessage = await chatService.sendMessage(currentMessages, selectedModel);
      
      dispatch({ type: 'ADD_MESSAGE', payload: assistantMessage });
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to send message';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      
      // Add error message for user feedback
      const errorResponse: Message = {
        id: crypto.randomUUID(),
        content: `Sorry, I encountered an error: ${errorMessage}. Please try again.`,
        role: 'assistant',
        timestamp: new Date(),
        status: 'error',
      };
      dispatch({ type: 'ADD_MESSAGE', payload: errorResponse });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const clearMessages = () => {
    dispatch({ type: 'CLEAR_MESSAGES' });
    storageService.clearMessages();
  };

  const contextValue: ChatContextType = {
    ...state,
    sendMessage,
    clearMessages,
    loadMessageHistory,
  };

  return (
    <ChatContext.Provider value={contextValue}>
      {children}
    </ChatContext.Provider>
  );
}

