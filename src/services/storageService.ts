import type { Message } from '../types';

const STORAGE_KEY = 'ai-chatbot-messages';

export class StorageService {
  saveMessages(messages: Message[]): void {
    try {
      const serializedMessages = messages.map(msg => ({
        ...msg,
        timestamp: msg.timestamp.toISOString(),
      }));
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(serializedMessages));
    } catch (error) {
      console.error('Failed to save messages to sessionStorage:', error);
    }
  }

  loadMessages(): Message[] {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (!stored) return [];

      const parsed = JSON.parse(stored) as Array<Omit<Message, 'timestamp'> & { timestamp: string }>;
      return parsed.map((msg) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    } catch (error) {
      console.error('Failed to load messages from sessionStorage:', error);
      return [];
    }
  }

  clearMessages(): void {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear messages from sessionStorage:', error);
    }
  }

  getStorageUsage(): { used: number; available: number } {
    try {
      const used = new Blob([sessionStorage.getItem(STORAGE_KEY) || '']).size;
      // Most browsers have ~5MB sessionStorage limit
      const available = 5 * 1024 * 1024; // 5MB in bytes
      return { used, available };
    } catch (error) {
      console.error('Failed to get storage usage:', error);
      return { used: 0, available: 5 * 1024 * 1024 };
    }
  }

  private MODEL_STORAGE_KEY = 'ai-chatbot-selected-model';
  
  saveSelectedModel(modelId: string): void {
    try {
      sessionStorage.setItem(this.MODEL_STORAGE_KEY, modelId);
    } catch (error) {
      console.error('Failed to save selected model:', error);
    }
  }
  
  loadSelectedModel(): string | null {
    try {
      return sessionStorage.getItem(this.MODEL_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to load selected model:', error);
      return null;
    }
  }
  
  clearSelectedModel(): void {
    try {
      sessionStorage.removeItem(this.MODEL_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear selected model:', error);
    }
  }
}

export const storageService = new StorageService();