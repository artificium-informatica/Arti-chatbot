/**
 * Language support service for chat-related components.
 * Manages language selection and translation strings for UI elements.
 */

export const SUPPORTED_LANGUAGES = ['en', 'pl'] as const;
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

/**
 * Get the configured chat language from environment.
 */
export function getChatLanguage(): SupportedLanguage {
  const lang = import.meta.env.VITE_CHAT_LANGUAGE?.toLowerCase();
  return SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage) 
    ? (lang as SupportedLanguage) 
    : 'en';
}

/**
 * Translation strings for chat UI elements.
 * Only includes text that appears in chat-related components.
 */
export const chatTranslations = {
  en: {
    // MessageInput component
    messagePlaceholder: (chatbotName: string) => `Message ${chatbotName}...`,
    thinkingMessage: (chatbotName: string) => `${chatbotName} is thinking...`,
    conversationEnded: 'Conversation has ended',
    charactersRemaining: 'characters remaining',
    sendButtonLabel: 'Send message',
    
    // Loading states
    loading: 'Loading...',
    
    // Errors (chat-specific only)
    failedToLoadWelcome: 'Failed to load welcome message',
    failedToLoadEnd: 'Failed to load end message',
  },
  pl: {
    // MessageInput component
    messagePlaceholder: (chatbotName: string) => `Napisz do ${chatbotName}...`,
    thinkingMessage: (chatbotName: string) => `${chatbotName} myśli...`,
    conversationEnded: 'Rozmowa zakończona',
    charactersRemaining: 'pozostałe znaki',
    sendButtonLabel: 'Wyślij wiadomość',
    
    // Loading states
    loading: 'Ładowanie...',
    
    // Errors (chat-specific only)
    failedToLoadWelcome: 'Nie udało się załadować wiadomości powitalnej',
    failedToLoadEnd: 'Nie udało się załadować wiadomości końcowej',
  },
} as const;

/**
 * Get translation strings for the current language.
 */
export function getChatTranslations() {
  const lang = getChatLanguage();
  return chatTranslations[lang];
}

/**
 * Get the file path for a language-specific markdown file.
 * Returns path with language suffix (e.g., '/assistant_start_message_en.md')
 */
export function getLocalizedFilePath(baseName: string): string {
  const lang = getChatLanguage();
  const extension = '.md';
  const baseWithoutExt = baseName.replace(extension, '');
  return `/${baseWithoutExt}_${lang}${extension}`;
}

/**
 * Get fallback file path (English version).
 */
export function getFallbackFilePath(baseName: string): string {
  const extension = '.md';
  const baseWithoutExt = baseName.replace(extension, '');
  return `/${baseWithoutExt}_en${extension}`;
}
