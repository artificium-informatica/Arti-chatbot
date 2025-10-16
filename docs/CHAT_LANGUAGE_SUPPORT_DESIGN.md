# Chat Language Support Design

## Overview

This document describes the design for adding internationalization (i18n) support to chat-related components in the AI chatbot application. The implementation is focused exclusively on the chat interface, leaving static pages and other components out of scope.

**Supported Languages**: English (en), Polish (pl)  
**Configuration Method**: Environment variable  
**Scope**: Chat interface only (messages, prompts, UI elements)

---

## 1. Requirements

### 1.1 In-Scope Components

The following chat-related elements must support language selection:

1. **Backend (Netlify Functions)**
   - Custom system prompt (with language-specific versions)
   - RAG context (if applicable)

2. **Frontend UI Components**
   - Welcome message (`WelcomeMessage.tsx`)
   - End-of-conversation message (`EndMessage.tsx`)
   - Message input placeholder and status texts (`MessageInput.tsx`)
   - Character counter messages
   - Loading states ("thinking..." messages)

3. **Static Message Files**
   - `assistant_start_message.md` (welcome)
   - `assistant_end_message.md` (conversation end)

4. **Backend Prompt Files**
   - `custom_system_prompt.md` (system instructions for LLM)

### 1.2 Out-of-Scope

- Static website pages (About, Services, Products, Pricing, Contact)
- Navigation menu
- Footer
- Header
- Social bar
- Legal info modal (already has bilingual support)
- SEO meta tags
- Error messages for API/network failures (remain in English)

---

## 2. Architecture

### 2.1 Language Selection Mechanism

**Environment Variable**: `VITE_CHAT_LANGUAGE`
- **Type**: String
- **Valid Values**: `en` (English), `pl` (Polish)
- **Default**: `en` if not set or invalid value provided
- **Scope**: 
  - Frontend: `VITE_` prefix makes it accessible via `import.meta.env.VITE_CHAT_LANGUAGE`
  - Backend: Available as `process.env.VITE_CHAT_LANGUAGE` in Netlify Functions

**Validation Logic**:
```typescript
const supportedLanguages = ['en', 'pl'] as const;
type SupportedLanguage = typeof supportedLanguages[number];

function getChatLanguage(): SupportedLanguage {
  const lang = import.meta.env.VITE_CHAT_LANGUAGE?.toLowerCase();
  return supportedLanguages.includes(lang as SupportedLanguage) 
    ? (lang as SupportedLanguage) 
    : 'en';
}
```

### 2.2 File Naming Convention

Language-specific files use a suffix pattern:

**Frontend (public folder)**:
- `assistant_start_message_en.md` (English welcome)
- `assistant_start_message_pl.md` (Polish welcome)
- `assistant_end_message_en.md` (English end message)
- `assistant_end_message_pl.md` (Polish end message)

**Backend (netlify/functions/data)**:
- `custom_system_prompt_en.md` (English system prompt)
- `custom_system_prompt_pl.md` (Polish system prompt)

**Fallback Strategy**:
- If language-specific file doesn't exist, fall back to English version
- If English version doesn't exist, use hardcoded default message
- Log warnings when falling back

---

## 3. Implementation Details

### 3.1 Backend Changes (Netlify Functions)

#### 3.1.1 System Prompt Loading (`netlify/functions/chat.ts`)

**Current Behavior**:
```typescript
const promptFile = path.resolve('netlify/functions/data/custom_system_prompt.md')
```

**New Behavior**:
```typescript
// At top of file
const chatLanguage = (process.env.VITE_CHAT_LANGUAGE?.toLowerCase() === 'pl') ? 'pl' : 'en';

// In system prompt section (around line 117)
const promptFile = path.resolve(
  `netlify/functions/data/custom_system_prompt_${chatLanguage}.md`
);

// Add fallback logic
if (!fs.existsSync(promptFile)) {
  logger.warn(`System prompt file not found for language '${chatLanguage}', trying fallback to 'en'`);
  const fallbackFile = path.resolve('netlify/functions/data/custom_system_prompt_en.md');
  
  if (fs.existsSync(fallbackFile)) {
    promptContent = fs.readFileSync(fallbackFile, 'utf8');
  } else {
    logger.warn('No system prompt files found, using default');
    // Use existing default logic
  }
}
```

**Why This Approach**:
- Simple file-based loading matches current architecture
- No need for translation service or complex i18n library on backend
- Language determined once at function initialization (no per-request overhead)
- Falls back gracefully to English if translation missing

#### 3.1.2 Prompt File Migration

**Task**: Rename and duplicate existing system prompt file

1. Create `custom_system_prompt_en.md` (copy of current file)
2. Create `custom_system_prompt_pl.md` (Polish translation)
3. Keep original `custom_system_prompt.md` temporarily for backward compatibility

**Polish Translation Considerations**:
- Translate all SPECIFIC RULES section
- Translate instruction sentences
- Keep technical terms and placeholders (`{{chatbotName}}`, `{{domainExpertise}}`) unchanged
- Maintain formatting and structure
- Translate CONTEXT_SECTION content (company info, products, services)

---

### 3.2 Frontend Changes

#### 3.2.1 Create Language Service

**New File**: `src/services/languageService.ts`

```typescript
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
    messagePlaceholder: (chatbotName: string) => `Wiadomość do ${chatbotName}...`,
    thinkingMessage: (chatbotName: string) => `${chatbotName} myśli...`,
    conversationEnded: 'Rozmowa została zakończona',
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
```

**Why This Approach**:
- Centralized language logic in one service
- Type-safe with TypeScript
- Simple object-based translations (no complex i18n library needed for small scope)
- Helper functions for file path resolution
- Easy to extend with more languages later

#### 3.2.2 Update PredefinedMessageService

**File**: `src/services/predefinedMessageService.ts`

**Changes Required**:

```typescript
import { getLocalizedFilePath, getFallbackFilePath, getChatTranslations } from './languageService';

const t = getChatTranslations();

export class PredefinedMessageService {
  static async loadWelcomeMessage(): Promise<string> {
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
      return this.getDefaultWelcomeMessage();
    }
  }

  static async loadEndMessage(): Promise<string> {
    // Similar logic for end message
    // ... (mirror the welcome message pattern)
  }
  
  private static getDefaultWelcomeMessage(): string {
    const lang = getChatLanguage();
    return lang === 'pl' 
      ? 'Witaj! Jak mogę Ci dzisiaj pomóc?'
      : 'Hello! How can I help you today?';
  }
  
  private static getDefaultEndMessage(): string {
    const lang = getChatLanguage();
    return lang === 'pl'
      ? 'Dziękuję za rozmowę!'
      : 'Thank you for chatting!';
  }
}
```

**Why This Approach**:
- Maintains existing caching mechanism
- Graceful fallback chain: localized → English → hardcoded default
- Minimal changes to existing code structure
- Logs warnings for debugging

#### 3.2.3 Update MessageInput Component

**File**: `src/components/MessageInput.tsx`

**Changes Required**:

```typescript
import { getChatTranslations } from '../services/languageService';

const MessageInput: React.FC = () => {
  const t = getChatTranslations();
  
  // ... existing state and logic ...
  
  return (
    <div className="message-input-container">
      {/* ... existing code ... */}
      
      <input
        ref={inputRef}
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder={
          hasConversationEnded 
            ? t.conversationEnded 
            : isLoading 
              ? t.thinkingMessage(chatbotName) 
              : t.messagePlaceholder(chatbotName)
        }
        className={`message-input ${isNearLimit ? 'near-limit' : ''} ${isAtLimit ? 'at-limit' : ''}`}
        maxLength={maxMessageSize}
        disabled={isLoading || hasConversationEnded}
      />
      <button
        type="submit"
        disabled={!message.trim() || isLoading || isAtLimit || hasConversationEnded}
        className="send-button"
        aria-label={t.sendButtonLabel}
      >
        <IoSend />
      </button>
      
      <div className={`character-counter ${isNearLimit ? 'warning' : ''} ${isAtLimit ? 'error' : ''}`}>
        {remainingChars} {t.charactersRemaining}
      </div>
    </div>
  );
};
```

**Why This Approach**:
- Uses translation strings from centralized service
- Maintains all existing functionality
- Simple replacement of hardcoded strings
- No structural changes to component

#### 3.2.4 Update WelcomeMessage Component

**File**: `src/components/WelcomeMessage.tsx`

**Changes Required**:

```typescript
import { getChatTranslations } from '../services/languageService';

const WelcomeMessage: React.FC = () => {
  const t = getChatTranslations();
  
  // ... existing logic ...
  
  if (isLoading) {
    return (
      <div className="welcome-message loading">
        <div className="welcome-content">
          <p>{t.loading}</p>
        </div>
      </div>
    );
  }
  
  // ... rest unchanged ...
};
```

#### 3.2.5 Update EndMessage Component

**File**: `src/components/EndMessage.tsx`

**Changes**: Mirror the WelcomeMessage pattern for loading state translation.

---

### 3.3 File Creation Tasks

#### 3.3.1 Create Language-Specific Welcome Messages

**File**: `public/assistant_start_message_en.md`
```markdown
Hello and welcome! I'm **Arti**, your **virtual assistant at Artificium Informatica**.
I'm here to help you explore our **AI-driven solutions, custom software development, and innovative products** for small and medium companies.

👉 **What would you like to discover today?** (ask about: products, services, company, pricing and more...)
```

**File**: `public/assistant_start_message_pl.md`
```markdown
Witaj! Jestem **Arti**, twój **wirtualny asystent firmy Artificium Informatica**.
Jestem tutaj, aby pomóc Ci poznać nasze **rozwiązania oparte na AI, usługi programistyczne oraz innowacyjne produkty** dla małych i średnich firm.

👉 **O czym chcesz porozmawiać?** (zapytaj o: produkty, usługi, firmę, cennik i więcej...)
```

#### 3.3.2 Create Language-Specific End Messages

**File**: `public/assistant_end_message_en.md`
```markdown
Thank you for chatting with me today — I'm glad I could assist you.
If you'd like to learn more or continue the conversation, feel free to connect with us:

🤝  [Schedule online call](https://cal.com/krzysztof-kucmierz)
📧  [Send email](mailto:contact@artificiuminformatica.pl)
🔗  [Follow us on LinkedIn](https://www.linkedin.com/company/artificium-informatica)

🔎 or use Social Bar icons below

We look forward to exploring how Artificium Informatica can support your company growth.
Have a great day! 🌿
```

**File**: `public/assistant_end_message_pl.md`
```markdown
Dziękuję za dzisiejszą rozmowę — cieszę się, że mogłem Ci pomóc.
Jeśli chcesz dowiedzieć się więcej lub kontynuować rozmowę, zapraszam do kontaktu:

🤝  [Umów spotkanie online](https://cal.com/krzysztof-kucmierz)
📧  [Wyślij email](mailto:contact@artificiuminformatica.pl)
🔗  [Obserwuj nas na LinkedIn](https://www.linkedin.com/company/artificium-informatica)

🔎 lub skorzystaj z ikon Social Bar poniżej

Miłego dnia! 🌿
```

#### 3.3.3 Create Language-Specific System Prompts

**Note**: The system prompt is extensive (~500 lines). For Polish version, key sections to translate:

1. Opening instruction line
2. SPECIFIC RULES section (all rule descriptions)
3. Formatting instructions
4. Answer length guidelines
5. Error handling messages
6. CONTEXT_SECTION content (company info, products, services descriptions)

**Files to Create**:
- `netlify/functions/data/custom_system_prompt_en.md` (copy current file)
- `netlify/functions/data/custom_system_prompt_pl.md` (translate all instructional text, keep structure)

**Translation Guidelines**:
- Keep placeholders unchanged: `{{chatbotName}}`, `{{domainExpertise}}`
- Keep technical terms in English where appropriate (e.g., "ChatGPT", product names)
- Maintain all formatting rules (bullets, spacing instructions)
- Preserve exact word count limits in guidelines
- Keep URLs unchanged
- Translate context content (company descriptions, product features)

---

## 4. Configuration & Deployment

### 4.1 Environment Variable Setup

**Add to `.env.local.example`**:
```bash
# Chat Language Configuration
# Determines the language for chat interface (welcome/end messages, prompts, UI elements)
# Valid values: 'en' (English), 'pl' (Polish)
# Default: 'en'
# Scope: Chat components only (static pages remain unchanged)
VITE_CHAT_LANGUAGE=en
```

**Netlify Configuration** (netlify.toml):
```toml
# No changes needed - VITE_ prefix variables are automatically 
# available in both build context and Functions runtime
```

**Deployment Checklist**:
1. Set `VITE_CHAT_LANGUAGE` in Netlify environment variables
2. Verify all language-specific files are in repository
3. Test both `en` and `pl` values
4. Test fallback behavior (missing files)
5. Test default behavior (variable not set)

### 4.2 Validation & Testing

**Test Scenarios**:

| Scenario | Expected Behavior |
|----------|------------------|
| `VITE_CHAT_LANGUAGE=en` | English messages, prompts, UI |
| `VITE_CHAT_LANGUAGE=pl` | Polish messages, prompts, UI |
| `VITE_CHAT_LANGUAGE=de` (invalid) | Falls back to English |
| Variable not set | Falls back to English |
| Polish file missing | Falls back to English file |
| All files missing | Uses hardcoded defaults |

**Verification Steps**:
1. **Backend**: Check Netlify Function logs for language selection and file loading
2. **Frontend**: Inspect browser console for fallback warnings
3. **UI**: Manually verify placeholder text, messages, and character counter
4. **Content**: Verify welcome/end messages display in correct language
5. **LLM**: Confirm system prompt language matches configuration (test responses)

---

## 5. Migration Strategy

### 5.1 Phase 1: Preparation (No Breaking Changes)

1. Create `languageService.ts`
2. Create all language-specific files (`*_en.md`, `*_pl.md`)
3. Keep existing non-suffixed files as fallback
4. Add `VITE_CHAT_LANGUAGE` to `.env.local.example` (default: `en`)

**Risk**: None - purely additive changes

### 5.2 Phase 2: Frontend Integration

1. Update `predefinedMessageService.ts` with language-aware loading
2. Update `MessageInput.tsx` with translation strings
3. Update `WelcomeMessage.tsx` and `EndMessage.tsx` with loading translations
4. Test with both `en` and `pl` settings

**Risk**: Low - components have fallback to existing behavior

### 5.3 Phase 3: Backend Integration

1. Update `netlify/functions/chat.ts` system prompt loading
2. Test with both language settings
3. Verify fallback logic works

**Risk**: Low - graceful fallback to English

### 5.4 Phase 4: Cleanup (Optional)

1. Remove non-suffixed markdown files after confirming all deployments use new logic
2. Update documentation

**Risk**: Low if tested thoroughly

---

## 6. Future Extensibility

### 6.1 Adding New Languages

To add a new language (e.g., German `de`):

1. Add language code to `SUPPORTED_LANGUAGES` in `languageService.ts`:
   ```typescript
   export const SUPPORTED_LANGUAGES = ['en', 'pl', 'de'] as const;
   ```

2. Add translations to `chatTranslations` object

3. Create language-specific files:
   - `public/assistant_start_message_de.md`
   - `public/assistant_end_message_de.md`
   - `netlify/functions/data/custom_system_prompt_de.md`

4. Update `.env.local.example` documentation

5. Test all components with new language code

**No code changes needed** beyond `languageService.ts` translations!

### 6.2 Advanced i18n (Out of Scope for v1)

If language support needs to expand beyond chat components:

- Consider full i18n library (react-i18next, next-intl)
- Implement language switcher UI
- Add browser language detection
- Support user preference storage
- Translate static pages, navigation, footer, etc.

**Current design intentionally avoids these complexities** to keep implementation lean and focused.

---

## 7. Documentation Updates Required

### 7.1 Update REQUIREMENTS.md

Add to "Configurability requirements" section:
```markdown
- chat interface language - if set to supported language code ('en', 'pl'), 
  determines language for chat messages, prompts, and UI elements **PENDING**
```

Add to "TODOs" section:
```markdown
- ✅ feature: Language support for chat interface (English, Polish) **DONE**
```

### 7.2 Update DESIGN.md

Add to "Required Environment Variables" section:
```markdown
**Chat Language Configuration**
- VITE_CHAT_LANGUAGE: Language for chat interface ('en'|'pl', default: 'en')
```

### 7.3 Update README.md

Add row to environment variables table:
```markdown
| VITE_CHAT_LANGUAGE | Language for chat interface ('en' or 'pl') | `en` | Chat welcome/end messages, prompts, UI text |
```

### 7.4 Update .github/copilot-instructions.md

Add to environment variable conventions (section 9):
```markdown
- VITE_CHAT_LANGUAGE: Determines chat interface language ('en'|'pl'); 
  frontend loads language-specific markdown files; backend uses language-specific system prompt
```

---

## 8. Implementation Checklist

### Backend
- [ ] Create `custom_system_prompt_en.md` (English version)
- [ ] Create `custom_system_prompt_pl.md` (Polish translation)
- [ ] Update `chat.ts` to load language-specific system prompt
- [ ] Add fallback logic with logging
- [ ] Test system prompt loading for both languages

### Frontend
- [ ] Create `languageService.ts` with types and translations
- [ ] Create `assistant_start_message_en.md`
- [ ] Create `assistant_start_message_pl.md`
- [ ] Create `assistant_end_message_en.md`
- [ ] Create `assistant_end_message_pl.md`
- [ ] Update `predefinedMessageService.ts` for language-aware loading
- [ ] Update `MessageInput.tsx` with translated UI strings
- [ ] Update `WelcomeMessage.tsx` loading state
- [ ] Update `EndMessage.tsx` loading state

### Configuration
- [ ] Add `VITE_CHAT_LANGUAGE` to `.env.local.example`
- [ ] Test with `en` setting
- [ ] Test with `pl` setting
- [ ] Test with invalid value (fallback to `en`)
- [ ] Test with variable not set (fallback to `en`)
- [ ] Test with missing files (fallback chain)

### Documentation
- [ ] Update REQUIREMENTS.md
- [ ] Update DESIGN.md
- [ ] Update DESIGN_FULL.md (if needed)
- [ ] Update README.md
- [ ] Update .github/copilot-instructions.md

### Testing
- [ ] Verify backend logs show correct language selection
- [ ] Verify frontend console shows fallback warnings when appropriate
- [ ] Verify UI displays correct placeholders and messages
- [ ] Verify welcome message displays in correct language
- [ ] Verify end message displays in correct language
- [ ] Verify character counter text in correct language
- [ ] Test conversation in Polish (LLM should respond per Polish prompt)
- [ ] Test conversation in English (LLM should respond per English prompt)

---

## 9. Summary

This design provides a **minimal, focused approach** to adding language support exclusively to chat-related components:

**Key Principles**:
- ✅ Single environment variable (`VITE_CHAT_LANGUAGE`) controls all chat language
- ✅ File-based approach (no complex i18n library needed)
- ✅ Graceful fallback chain (localized → English → hardcoded default)
- ✅ Type-safe with TypeScript
- ✅ Easy to extend with more languages
- ✅ No breaking changes to existing functionality
- ✅ Keeps static pages out of scope (as required)
- ✅ Follows existing architecture patterns (services, file-based loading)

**Benefits**:
- Simple to implement and maintain
- No additional dependencies
- Clear separation between chat and non-chat components
- Consistent with project's "keep it lean" philosophy
- Allows testing/deployment per language market without full site translation

**Estimated Effort**: 4-6 hours (including translation of system prompt content)
