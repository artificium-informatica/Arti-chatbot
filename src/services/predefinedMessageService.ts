/**
 * Service for loading static messages displayed in the chat interface.
 * - Welcome message: Displayed at the start of conversations
 * - End message: Displayed when conversation limit is reached
 * 
 * These messages are loaded from static markdown files and are only displayed in the UI,
 * never sent to the LLM as part of the conversation context.
 */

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
      const response = await fetch('/assistant_start_message.md');
      if (!response.ok) {
        throw new Error(`Failed to load welcome message: ${response.status}`);
      }
      
      const content = await response.text();
      cachedWelcomeMessage = content;
      return content;
    } catch (error) {
      console.error('Error loading welcome message:', error);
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
      const response = await fetch('/assistant_end_message.md');
      if (!response.ok) {
        throw new Error(`Failed to load end message: ${response.status}`);
      }
      
      const content = await response.text();
      cachedEndMessage = content;
      return content;
    } catch (error) {
      console.error('Error loading end message:', error);
      // Return a fallback message if the file can't be loaded
      return this.getDefaultEndMessage();
    }
  }

  /**
   * Returns a default welcome message as fallback
   */
  private static getDefaultWelcomeMessage(): string {
    return `# Welcome to AI-powered Virtual Assistant! 👋

I'm here to assist you with your questions. Start a conversation by typing a message below.`;
  }

  /**
   * Returns a default end message as fallback
   */
  private static getDefaultEndMessage(): string {
    return `# Thank You for This Conversation! 🙏

We've reached the conversation limit. Refresh the page to start a new conversation.`;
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
