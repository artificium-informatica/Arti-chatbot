/**
 * Service for loading static messages displayed in the chat interface.
 * - Welcome message: Displayed at the start of conversations
 * - End message: Displayed when conversation limit is reached
 * 
 * These messages are loaded from static markdown files and are only displayed in the UI,
 * never sent to the LLM as part of the conversation context.
 */

import { getLocalizedFilePath, getFallbackFilePath, getChatTranslations, getChatLanguage } from './languageService';

const t = getChatTranslations();

let cachedWelcomeMessage: string | null = null;
let cachedEndMessage: string | null = null;

export class PredefinedMessageService {
  /**
   * Loads the welcome message from the public markdown file.
   * The result is cached to avoid repeated network requests.
   */
  static async loadWelcomeMessage(): Promise<string> {
    // Return cached message if available
    if (cachedWelcomeMessage !== null) {
      return cachedWelcomeMessage;
    }

    try {
      // Try language-specific file first
      const localizedPath = getLocalizedFilePath('assistant_start_message.md');
      let response = await fetch(localizedPath);
      
      // Fallback to English if localized version not found
      if (!response.ok && response.status === 404) {
        console.warn(`Localized welcome message not found, falling back to English`);
        const fallbackPath = getFallbackFilePath('assistant_start_message.md');
        response = await fetch(fallbackPath);
      }
      
      if (!response.ok) {
        throw new Error(`Failed to load welcome message: ${response.status}`);
      }
      
      const content = await response.text();
      cachedWelcomeMessage = content;
      return content;
    } catch (error) {
      console.error(t.failedToLoadWelcome, error);
      // Return a fallback message if the file can't be loaded
      return this.getDefaultWelcomeMessage();
    }
  }

  /**
   * Loads the end message from the public markdown file.
   * The result is cached to avoid repeated network requests.
   */
  static async loadEndMessage(): Promise<string> {
    // Return cached message if available
    if (cachedEndMessage !== null) {
      return cachedEndMessage;
    }

    try {
      // Try language-specific file first
      const localizedPath = getLocalizedFilePath('assistant_end_message.md');
      let response = await fetch(localizedPath);
      
      // Fallback to English if localized version not found
      if (!response.ok && response.status === 404) {
        console.warn(`Localized end message not found, falling back to English`);
        const fallbackPath = getFallbackFilePath('assistant_end_message.md');
        response = await fetch(fallbackPath);
      }
      
      if (!response.ok) {
        throw new Error(`Failed to load end message: ${response.status}`);
      }
      
      const content = await response.text();
      cachedEndMessage = content;
      return content;
    } catch (error) {
      console.error(t.failedToLoadEnd, error);
      // Return a fallback message if the file can't be loaded
      return this.getDefaultEndMessage();
    }
  }

  /**
   * Returns a default welcome message as fallback
   */
  private static getDefaultWelcomeMessage(): string {
    const lang = getChatLanguage();
    return lang === 'pl'
      ? 'Witaj! Jak mogę Ci dzisiaj pomóc?'
      : 'Hello! How can I help you today?';
  }

  /**
   * Returns a default end message as fallback
   */
  private static getDefaultEndMessage(): string {
    const lang = getChatLanguage();
    return lang === 'pl'
      ? 'Dziękuję za rozmowę!'
      : 'Thank you for chatting!';
  }

  /**
   * Clears the cached messages (useful for testing or forcing reload)
   */
  static clearCache(): void {
    cachedWelcomeMessage = null;
    cachedEndMessage = null;
  }
}

export const predefinedMessageService = new PredefinedMessageService();
