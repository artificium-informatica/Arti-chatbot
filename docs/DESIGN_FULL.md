# AI-powered Virtual Assistant Application Design

## Overview

This document outlines the complete design for a React + TypeScript AI-powered Virtual Assistant application with multilingual support, static marketing pages, SEO optimization, and multi-provider LLM integration (HuggingFace, OpenAI, with Anthropic infrastructure ready). The application provides a responsive interface for real-time AI conversations, supplemented by informational pages and configurable contact options.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend (React + i18n)                      │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  React Router (Browser History)                          │   │
│  │  ├── /{lang}/ (Landing or Chat)                          │   │
│  │  ├── /{lang}/about, /services, /products, etc.           │   │
│  │  └── Language detection & routing                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  Chat Interface          │  Static Pages (i18n)                │
│  ┌────────────────┐      │  ┌──────────────────────┐           │
│  │ Header + Nav   │      │  │ PageLayout           │           │
│  │ ChatArea       │      │  │ ├── DesktopNav       │           │
│  │ MessageInput   │      │  │ ├── HamburgerMenu    │           │
│  │ ModelSelector  │      │  │ ├── LanguageSwitcher │           │
│  │ SocialBar      │      │  │ └── SEO Meta Tags    │           │
│  │ Footer         │      │  └──────────────────────┘           │
│  └────────────────┘      │                                     │
│                                                                 │
│  ┌──────────────────┐  ┌────────────────────────────────────┐  │
│  │ Message Context  │  │ Model Selection Context            │  │
│  │ (Chat State)     │  │ (LLM State)                        │  │
│  └──────────────────┘  └────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │   SessionStorage (Messages + Models + i18n locale)      │   │
│  └─────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│         HTTP Client → Netlify Functions (+ Model + Provider)    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                 ┌───────────────────────────────┐
                 │    Netlify Functions          │
                 │  ┌─────────────────────────┐  │
                 │  │ Provider Factory        │  │
                 │  │ ├── HuggingFace         │  │
                 │  │ ├── OpenAI              │  │
                 │  │ └── Anthropic (planned) │  │
                 │  └─────────────────────────┘  │
                 │  ┌─────────────────────────┐  │
                 │  │ API Throttler (FIFO)    │  │
                 │  │ RAG Utils (optional)    │  │
                 │  └─────────────────────────┘  │
                 └───────────────────────────────┘
                              │
                              ▼
         ┌──────────────────────────────────────────┐
         │   LLM Provider APIs                      │
         │   ├── HuggingFace Inference API          │
         │   ├── OpenAI API                         │
         │   └── Anthropic API (Phase 3)            │
         └──────────────────────────────────────────┘
```

### Technology Stack

#### Frontend
- **Framework**: React 19.1.1
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with responsive design
- **Routing**: React Router DOM v7 (browser history mode)
- **i18n**: react-i18next with namespace support
- **State Management**: React Context API
- **Storage**: Browser sessionStorage + localStorage (locale)
- **Icons**: React Icons
- **Markdown**: react-markdown (for messages and content)
- **Linting**: ESLint

#### Backend
- **Platform**: Netlify Functions (Serverless)
- **Runtime**: Node.js 20
- **AI Integration**: Multi-provider architecture (Strategy + Factory patterns)
  - **Current**: HuggingFace (@huggingface/inference v4.8.0)
  - **Planned**: OpenAI, Anthropic Claude
- **Bundler**: esbuild
- **HTTP**: Built-in Netlify Functions handling

#### Deployment
- **Hosting**: Netlify
- **CDN**: Global edge network
- **Security**: Server-side API key management
- **SSL**: Automatic HTTPS certificates

## Component Architecture

### 1. App Component (`src/App.tsx`)
- **Responsibility**: Root component that orchestrates the entire application
- **Key Features**:
  - Provides message context to child components
  - Handles global error boundaries
  - Manages application-wide state

### 2. Header Component (`src/components/Header.tsx`)
- **Responsibility**: Top navigation and branding
- **Key Features**:
  - Simple logo display
  - Dark color scheme
  - Responsive design

### 3. ChatArea Component (`src/components/ChatArea.tsx`)
- **Responsibility**: Displays conversation history
- **Key Features**:
  - Auto-scroll to latest messages
  - Scroll-up functionality for message history
  - White/light background
  - Message bubbles with user/assistant styling
  - Loading indicators during AI responses
  - Welcome message display at conversation start

### 4. MessageInput Component (`src/components/MessageInput.tsx`)
- **Responsibility**: User input interface with model selection
- **Key Features**:
  - LLM model selection dropdown
  - Text input field with configurable character limit
  - Real-time character counter with visual feedback
  - Progressive warning indicators (>80%, >95% of limit)
  - Send button
  - Enter key submission
  - Input validation
  - Disabled state during AI processing
  - Model error display

### 5. Footer Component (`src/components/Footer.tsx`)
- **Responsibility**: Application footer
- **Key Features**:
  - "Powered by Artificium Informatica" text
  - Link to LinkedIn company page
  - Responsive design

### 6. Message Component (`src/components/Message.tsx`)
- **Responsibility**: Individual message display
- **Key Features**:
  - User vs Assistant message styling
  - Timestamp display
  - Text content rendering

### 7. WelcomeMessage Component (`src/components/WelcomeMessage.tsx`)
- **Responsibility**: Static welcome message display with bilingual support
- **Key Features**:
  - Loads content from `public/assistant_start_message_{lang}.md` (en/pl)
  - Language determined by `VITE_CHAT_LANGUAGE` environment variable
  - Displays markdown-formatted welcome message
  - Only visible when conversation is empty
  - Never sent to LLM (UI-only element)
  - Cached for performance
  - Styled to match assistant message appearance

### 8. EndMessage Component (`src/components/EndMessage.tsx`)
- **Responsibility**: Static end-of-conversation message display with bilingual support
- **Key Features**:
  - Loads content from `public/assistant_end_message_{lang}.md` (en/pl)
  - Language determined by `VITE_CHAT_LANGUAGE` environment variable
  - Displays markdown-formatted goodbye message with contact information
  - Only visible when conversation limit is reached
  - Never sent to LLM (UI-only element)
  - Cached for performance
  - Styled with red/pink gradient to differentiate from regular messages
  - Triggered by `conversationEnded` flag on last message

### 9. ModelSelector Component (`src/components/ModelSelector.tsx`)
- **Responsibility**: LLM model selection dropdown
- **Key Features**:
  - Dropdown with available models
  - User-friendly display names
  - Persistence of selection

### 10. ModelErrorAlert Component (`src/components/ModelErrorAlert.tsx`)
- **Responsibility**: Model-related error display
- **Key Features**:
  - Error message display
  - User dismissal capability

### 11. SocialBar Component (`src/components/SocialBar.tsx`)
- **Responsibility**: Social media and contact icons bar
- **Key Features**:
  - Configurable icon selection via `VITE_SOCIAL_ICONS_ORDER` (max 4 icons)
  - Supports: phone, email, video booking, Facebook, Instagram, LinkedIn, GitHub
  - Responsive design with hover effects
  - Environment-driven contact information
  - Automatic invalid icon filtering

### 12. NavigationMenu Component (`src/components/NavigationMenu.tsx`)
- **Responsibility**: Mobile hamburger navigation menu
- **Key Features**:
  - Slide-out menu for mobile devices
  - Language switcher integration
  - Links to static pages (About, Services, Products, Pricing, Contact)
  - Configurable visibility via `VITE_ENABLE_NAVIGATION_MENU`

### 13. DesktopNavigation Component (`src/components/DesktopNavigation.tsx`)
- **Responsibility**: Desktop navigation bar
- **Key Features**:
  - Horizontal menu for desktop viewports
  - Language switcher integration
  - Links to all static pages
  - Active route highlighting

### 14. HamburgerButton Component (`src/components/HamburgerButton.tsx`)
- **Responsibility**: Mobile menu toggle button
- **Key Features**:
  - Animated hamburger icon
  - Open/close state transitions
  - Accessible button with aria-label

### 15. LanguageSwitcher Component (`src/components/LanguageSwitcher.tsx`)
- **Responsibility**: Language selection for static pages
- **Key Features**:
  - Toggle between English and Polish
  - Persists selection to localStorage
  - Updates i18next language context
  - Route redirection on language change

### 16. LegalInfoModal Component (`src/components/LegalInfoModal.tsx`)
- **Responsibility**: Display legal information modal
- **Key Features**:
  - Bilingual content loading from `public/legal_info_{lang}.md`
  - Markdown rendering
  - Modal overlay with close button
  - Triggered from Footer

### 17. CTAButton Component (`src/components/CTAButton.tsx`)
- **Responsibility**: Call-to-action button for static pages
- **Key Features**:
  - Styled primary action button
  - Configurable text and onClick handler
  - Responsive design

### 18. FooterStatic Component (`src/components/FooterStatic.tsx`)
- **Responsibility**: Footer for static pages
- **Key Features**:
  - Company branding
  - Legal information modal trigger
  - Bilingual support

### 19-24. Page Components (`src/pages/`)
- **LandingPage.tsx**: Home landing page with hero section
- **AboutPage.tsx**: Company about page
- **ServicesPage.tsx**: Services listing page
- **ProductsPage.tsx**: Products page
- **PricingPage.tsx**: Pricing information page
- **ContactPage.tsx**: Contact information page
- **PageLayout.tsx**: Wrapper component providing consistent layout, SEO meta tags, and navigation for all static pages

## Data Models

### Message Interface
```typescript
interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  status?: 'pending' | 'completed' | 'error';
  conversationEnded?: boolean; // Indicates conversation limit reached
}
```

### Chat Session Interface
```typescript
interface ChatSession {
  id: string;
  messages: Message[];
  createdAt: Date;
  lastUpdated: Date;
}
```

### LLM Configuration Interface
```typescript
interface LLMConfig {
  provider: 'huggingface' | 'openai';
  apiKey: string;
  model: string;
  baseUrl?: string;
}
```

### LLM Selection Interfaces
```typescript
interface LLMOption {
  id: string;
  name: string;
  displayName: string;
  isAvailable: boolean;
}

interface ModelSelectionState {
  selectedModel: string;
  availableModels: LLMOption[];
  modelError: string | null;
}
```

## State Management

### Message Context
- **Purpose**: Global state management for chat messages
- **Implementation**: React Context API
- **State Structure**:
  ```typescript
  interface MessageContextType {
    messages: Message[];
    isLoading: boolean;
    error: string | null;
    hasConversationEnded: boolean; // Computed from last message
    sendMessage: (content: string) => Promise<void>;
    clearMessages: () => void;
    loadMessageHistory: () => void;
  }
  ```

### Model Selection Context
- **Purpose**: Global state management for LLM model selection
- **Implementation**: React Context API with sessionStorage persistence
- **State Structure**:
  ```typescript
  interface ModelSelectionContextType {
    selectedModel: string;
    availableModels: LLMOption[];
    setSelectedModel: (modelId: string) => void;
    modelError: string | null;
    clearModelError: () => void;
  }
  ```

## Services

### 1. Chat Service (`src/services/chatService.ts`)
- **Responsibility**: Chat API communication via Netlify Functions
- **Key Methods**:
  - `sendMessage(messages: Message[], selectedModel?: string): Promise<Message>`
- **Features**:
  - Netlify Functions integration
  - Model parameter support
  - Error handling and retry logic
  - Message format standardization

### 2. Storage Service (`src/services/storageService.ts`)
- **Responsibility**: Browser storage management
- **Key Methods**:
  - `saveMessages(messages: Message[]): void`
  - `loadMessages(): Message[]`
  - `clearMessages(): void`
  - `saveSelectedModel(modelId: string): void`
  - `loadSelectedModel(): string | null`
- **Features**:
  - SessionStorage persistence
  - Model selection persistence
  - Data serialization/deserialization

### 3. Model Service (`src/services/modelService.ts`)
- **Responsibility**: LLM model configuration management
- **Key Methods**:
  - `getAvailableModels(): LLMOption[]`
  - `getDefaultModel(): string`
- **Features**:
  - Environment-driven configuration
  - Hardcoded fallback models
  - User-friendly display names

### 4. Welcome Message Service (`src/services/predefinedMessageService.ts`)
- **Responsibility**: Loading and caching static messages (welcome and end) with bilingual support
- **Key Methods**:
  - `loadWelcomeMessage(language?: string): Promise<string>` - Loads from `public/assistant_start_message_{lang}.md`
  - `loadEndMessage(language?: string): Promise<string>` - Loads from `public/assistant_end_message_{lang}.md`
  - `clearCache(): void` - Clears all cached content
- **Features**:
  - Bilingual support (English/Polish) via language parameter
  - Separate caching for welcome and end messages per language
  - Fallback messages if file loading fails
  - Single fetch per message type per language per session

### 5. Language Service (`src/services/languageService.ts`)
- **Responsibility**: Chat UI language management and translations
- **Key Methods**:
  - `getChatLanguage(): SupportedLanguage` - Gets configured language from `VITE_CHAT_LANGUAGE`
  - `chatTranslations` - Translation strings for UI elements
- **Features**:
  - Support for English (`en`) and Polish (`pl`)
  - Configurable via environment variable
  - Centralized translation strings for chat components
  - Used by MessageInput, WelcomeMessage, EndMessage components

### 6. SEO Service (`src/services/seoService.ts`)
- **Responsibility**: Dynamic SEO meta tag and structured data management
- **Key Methods**:
  - `updatePageMeta(meta: PageMeta)` - Updates document meta tags
  - `companyInfo` - Structured data for organization schema
- **Features**:
  - Dynamic title, description, keywords updates
  - Open Graph and Twitter Card meta tags
  - JSON-LD structured data for search engines
  - Canonical URL management
  - Integrates with i18n for localized SEO content

### 7. i18n Configuration (`src/i18n/config.ts`)
- **Responsibility**: Internationalization setup for static pages
- **Key Features**:
  - react-i18next integration
  - Browser language detection
  - Namespace-based translations (common, landing, about, services, products, pricing, contact)
  - Locale persistence in localStorage
  - Fallback to English for missing translations

### 8. RAG Service (`netlify/functions/utils/ragUtils.ts`)
- **Responsibility**: Retrieval-Augmented Generation for enhanced AI responses
- **Control**: Enabled via `ENABLE_RAG` environment variable in chat.ts
- **Key Methods**:
  - `loadVectorStore(): Promise<void>` - Load document embeddings from JSON storage
  - `generateEmbedding(text: string): Promise<number[]>` - Create 384-dim embeddings via HuggingFace
  - `searchSimilar(query: string): Promise<VectorDocument[]>` - Find relevant documents using cosine similarity
  - `enhancePrompt(userMessage: string, basePrompt: string): Promise<string>` - Inject context into LLM prompts
- **Features**:
  - **Vector Storage**: File-based JSON storage with 384-dimensional embeddings
  - **Embedding Model**: sentence-transformers/all-MiniLM-L6-v2 via HuggingFace API
  - **Similarity Search**: ml-matrix cosine similarity with configurable threshold (0.7)
  - **Text Processing**: compromise.js for intelligent document chunking
  - **Context Injection**: Up to n=5 (n is configurable) relevant chunks automatically added to prompts
  - **Graceful Fallbacks**: System continues normally if RAG fails or vector store unavailable
  - **Path Resolution**: Multi-path fallback for vector store location (development/production)
  - **On-Demand Activation**: Only runs when ENABLE_RAG=true in environment

#### RAG Data Model
```typescript
interface VectorDocument {
  id: string;
  content: string;
  embedding: number[];
  filename: string;
}

interface VectorStore {
  documents: VectorDocument[];
}
```

#### RAG Integration Flow
1. **Document Processing**: Text chunks converted to embeddings using prepare_vectors.js tools
2. **Query Processing**: User messages embedded using same model for consistency
3. **Similarity Search**: Cosine similarity finds most relevant document chunks
4. **Context Injection**: Relevant content automatically added to LLM prompts
5. **Enhanced Response**: AI generates responses using both conversation history and document context

## API Integration

### Multi-Provider Architecture

The application implements a flexible provider-based architecture supporting multiple LLM services:

**Design Patterns:**
- **Strategy Pattern**: `InferenceProvider` interface abstracts provider-specific implementations
- **Factory Pattern**: `InferenceProviderFactory` handles provider instantiation and validation

**Provider Structure:**
```typescript
interface InferenceProvider {
  providerId: string;
  chatCompletion(params: ChatCompletionParams): Promise<ChatCompletionResponse>;
  supportsModel(modelId: string): boolean;
  getRequiredEnvVars(): string[];
  isConfigured(): boolean;
}
```

**Current Providers:**
- ✅ **HuggingFace** (Phase 1 - Implemented)
- ✅ **OpenAI** (Phase 2 - Implemented)
- 🔧 **Anthropic Claude** (Phase 3 - Infrastructure ready, needs AnthropicProvider.ts)

**Key Files:**
- `netlify/functions/providers/InferenceProvider.ts` - Interface definition
- `netlify/functions/providers/HuggingFaceProvider.ts` - HF implementation
- `netlify/functions/providers/OpenAIProvider.ts` - OpenAI implementation
- `netlify/functions/providers/InferenceProviderFactory.ts` - Provider factory
- `netlify/functions/types/index.ts` - Shared types

### HuggingFace Integration

https://huggingface.co/docs/huggingface.js/inference/README

#### Implementation Approach
- **Client Library**: `@huggingface/inference` - Official HuggingFace.js Inference Client
- **Deployment**: Netlify Functions (serverless backend)
- **Authentication**: Server-side API key storage for security
- **Model Support**: Text generation models optimized for conversational AI

#### Client Initialization
```typescript
import { InferenceClient } from '@huggingface/inference';

const client = new InferenceClient(process.env.HUGGINGFACE_API_KEY);
```

#### Chat Completion API
The implementation uses exclusively the Chat Completion API for optimal conversation handling:

```typescript
const result = await client.chatCompletion({
  model: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
  messages: [
    { role: 'user', content: 'Hello!' },
    { role: 'assistant', content: 'Hi there!' },
    { role: 'user', content: 'How are you?' }
  ],
  max_tokens: MAX_TOKENS,
});
```

**Key Features:**
- **Native Conversation Format**: Messages maintain proper role-based structure
- **Context Preservation**: Full conversation history sent with each request
- **Optimal Performance**: Designed specifically for chat interactions
- **Model Compatibility**: Works with modern instruction-tuned models

#### API Throttling Implementation

To prevent API abuse and ensure fair usage, the application implements a unified throttling mechanism working across all providers:

```typescript
class APIThrottler {
  private static instance: APIThrottler;
  private queue: QueuedRequest[] = [];
  private lastCallTime = 0;
  private readonly RATE_LIMIT_MS: number;
  private readonly MAX_QUEUE_SIZE: number;


  static getInstance(): APIThrottler {
    if (!APIThrottler.instance) {
      APIThrottler.instance = new APIThrottler();
    }
    return APIThrottler.instance;
  }

  async throttledChatCompletion(provider: InferenceProvider, params: ChatCompletionParams): Promise<ChatCompletionResponse> {
    return new Promise((resolve, reject) => {
      if (this.queue.length >= this.MAX_QUEUE_SIZE) {
        reject(new Error('Request queue is full. Please try again later.'));
        return;
      }
      this.queue.push({ resolve, reject, provider, params });
      this.processQueue();
    });
  }
}
```

**Throttling Features:**
- **Configurable Rate Limiting**: Default 1 API call per second (configurable via `THROTTLING_INTERVAL`)
- **Queue Size Limits**: Maximum 15 queued requests (configurable via `THROTTLING_QUEUE_LENGTH`)
- **Request Queuing**: Automatic queuing for burst traffic scenarios
- **Queue Overflow Protection**: Rejects requests when queue is full
- **Singleton Pattern**: Ensures consistent rate limiting across function instances
- **Fair Processing**: First-in-first-out queue processing
- **Error Handling**: Proper error propagation through the queue system


## UI/UX Design

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    Header (Dark)                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│               Chat Area (Light/White)                   │
│                                                         │
│  ┌─────────────────┐    ┌─────────────────┐            │
│  │   User Message  │    │  Assistant Msg  │            │
│  └─────────────────┘    └─────────────────┘            │
│                                                         │
│                    [Scroll Area]                        │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Input: [________________________] [Send]              │
├─────────────────────────────────────────────────────────┤
│              Footer (Powered by...)                     │
└─────────────────────────────────────────────────────────┘
```

### Responsive Design
- **Mobile**: Single column layout, optimized touch targets
- **Tablet**: Adaptive layout with comfortable spacing
- **Desktop**: Fixed max-width with centered content

### Color Scheme
- **Header**: Dark background (#1a1a1a or similar)
- **Main Area**: White or very light background (#ffffff, #fafafa)
- **User Messages**: Light blue background (#e3f2fd)
- **Assistant Messages**: Light gray background (#f5f5f5)
- **Accent Colors**: Blue for buttons and links (#1976d2)

## Environment Configuration

### Frontend Environment Variables
```env
# Client-side configuration (exposed to browser)
# Multi-provider model configuration (new format)
VITE_DEFAULT_MODEL=openai:gpt-4o-mini
VITE_AVAILABLE_MODELS=openai:gpt-4o,openai:gpt-4o-mini,huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507

# Legacy HuggingFace-only format (still supported)
VITE_DEFAULT_HUGGINGFACE_MODEL=Qwen/Qwen3-30B-A3B-Instruct-2507
VITE_HUGGINGFACE_AVAILABLE_MODELS=Qwen/Qwen3-30B-A3B-Instruct-2507,meta-llama/Llama-3.1-8B-Instruct

# UI Configuration
VITE_SHOW_LLM_SELECTION=true
VITE_MAX_MESSAGE_SIZE=1000
VITE_CHAT_LANGUAGE=en
VITE_CHATBOT_NAME=Arti
VITE_CHAT_ROUTE=/  # Optional: change chat route (default: /)

# Navigation & Static Pages
VITE_ENABLE_NAVIGATION_MENU=true  # Show/hide hamburger menu
VITE_ENABLE_STATIC_PAGES=true  # Enable About, Services, etc. pages

# SocialBar Configuration
VITE_SOCIAL_ICONS_ORDER=phone,email,video,linkedin  # Max 4 icons
VITE_SOCIAL_PHONE=+48123456789
VITE_SOCIAL_EMAIL=contact@artificiuminformatica.pl
VITE_SOCIAL_EMAIL_SUBJECT=Customer Inquiry routed by Virtual Assistant
VITE_SOCIAL_BOOK_VIDEO_URL=https://cal.com/username
VITE_SOCIAL_FACEBOOK=https://facebook.com/page
VITE_SOCIAL_INSTAGRAM=https://instagram.com/profile
VITE_SOCIAL_LINKEDIN=https://linkedin.com/in/username
VITE_SOCIAL_GITHUB=https://github.com/username
```

### Backend Environment Variables
```env
# Server-side configuration (secure - Netlify Functions only)
# Provider API Keys (at least one required)
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Chat Configuration
CHATBOT_NAME=Arti
CHATBOT_DOMAIN_EXPERTISE=general knowledge
CUSTOM_SYSTEM_PROMPT=true
MAX_USER_MESSAGES=20
OUTPUT_TOKENS_LIMIT=1000

# Feature Toggles
DEBUG_MODE=false
ENABLE_RAG=false

# API Rate Limiting
THROTTLING_INTERVAL=1000
THROTTLING_QUEUE_LENGTH=15
```

#### Configuration Details

#### Multi-Provider Model Configuration
- **VITE_DEFAULT_MODEL** (string): Default model with optional provider prefix
  - Format: `provider:model` (e.g., `openai:gpt-4o-mini`) or just `model` (provider inferred)
  - Provider inference: `gpt-*` → OpenAI, `claude-*` → Anthropic, others → HuggingFace
- **VITE_AVAILABLE_MODELS** (comma-separated): List of models with optional provider prefixes
- **Legacy variables**: `VITE_DEFAULT_HUGGINGFACE_MODEL` and `VITE_HUGGINGFACE_AVAILABLE_MODELS` still supported

#### Language Configuration
- **VITE_CHAT_LANGUAGE** (string, default: `en`): Chat UI language (`en` or `pl`)
  - Controls welcome/end message files loaded (`assistant_start_message_{lang}.md`)
  - Controls UI translation strings in MessageInput and other components
  - Bilingual support: English and Polish
  - Note: Static pages use separate i18n system via react-i18next

#### Navigation & Static Pages Configuration
- **VITE_ENABLE_NAVIGATION_MENU** (boolean, default: `true`): Show/hide hamburger navigation menu
- **VITE_ENABLE_STATIC_PAGES** (boolean, default: `true`): Enable static pages (About, Services, Products, Pricing, Contact)
  - When disabled, only chat interface is available

#### SocialBar Configuration
- **VITE_SOCIAL_ICONS_ORDER** (comma-separated, default: `phone,email,facebook,instagram`): Icon selection and order (max 4)
  - Available icons: `phone`, `email`, `video`, `facebook`, `instagram`, `linkedin`, `github`
- **VITE_SOCIAL_PHONE**: Phone number with country code
- **VITE_SOCIAL_EMAIL**: Contact email address
- **VITE_SOCIAL_EMAIL_SUBJECT**: Default email subject line
- **VITE_SOCIAL_BOOK_VIDEO_URL**: Video call booking link (e.g., Cal.com)
- **VITE_SOCIAL_FACEBOOK**: Facebook page URL
- **VITE_SOCIAL_INSTAGRAM**: Instagram profile URL
- **VITE_SOCIAL_LINKEDIN**: LinkedIn profile URL
- **VITE_SOCIAL_GITHUB**: GitHub profile URL

#### Chat Behavior Configuration
- **CUSTOM_SYSTEM_PROMPT** (boolean, default: `true`): Enable custom system prompts with domain expertise
- **CHATBOT_DOMAIN_EXPERTISE** (string, default: `"general knowledge"`): Domain specialization for AI-powered Virtual Assistant responses
  - Value substituted into `${domainExpertise}` placeholders in system prompt file
- **MAX_USER_MESSAGES** (number, default: `20`): Maximum interactions before conversation reset prompt
- **OUTPUT_TOKENS_LIMIT** (number, default: `1000`): Maximum tokens for AI responses

#### Input Controls
- **VITE_MAX_MESSAGE_SIZE** (number, default: `1000`): Character limit for user messages
  - Frontend displays progressive warnings at 80% and 95% thresholds
  - Visual feedback with color-coded character counter

#### RAG System Control
- **ENABLE_RAG** (boolean, default: `false`): Enable Retrieval-Augmented Generation
  - When enabled, searches vector store for relevant context
  - Automatically enhances prompts with document snippets
  - Gracefully degrades if vector store unavailable

#### API Rate Limiting
- **THROTTLING_INTERVAL** (number, default: `1000`): Milliseconds between API calls
- **THROTTLING_QUEUE_LENGTH** (number, default: `15`): Maximum queued requests before rejection

#### Supported Models

The application supports models from multiple providers:

**OpenAI Models:**
- `gpt-4o` - Latest GPT-4 Omni model
- `gpt-4o-mini` - Cost-effective GPT-4 Omni Mini
- Format: `openai:gpt-4o-mini` or just `gpt-4o-mini` (provider inferred)

**HuggingFace Models:**
- `Qwen/Qwen3-30B-A3B-Instruct-2507` - High-quality Qwen 3 model
- `meta-llama/Llama-3.1-8B-Instruct` - Balanced performance
- `meta-llama/Llama-3.2-3B-Instruct` - Fast responses
- `Qwen/Qwen2.5-7B-Instruct` - Good multilingual support
- Format: `huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507` or model ID directly

**Anthropic Models (Phase 3):**
- Infrastructure ready, awaiting AnthropicProvider.ts implementation
- Planned: `claude-3-5-sonnet`, `claude-3-opus`
- Format: `anthropic:claude-3-5-sonnet` or just `claude-3-5-sonnet`

#### Model Configuration
```env
# Configure available models with provider prefixes
VITE_AVAILABLE_MODELS=openai:gpt-4o,openai:gpt-4o-mini,huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507

# Or use legacy HuggingFace-only format (still supported)
VITE_HUGGINGFACE_AVAILABLE_MODELS=Qwen/Qwen3-30B-A3B-Instruct-2507,meta-llama/Llama-3.1-8B-Instruct
```

#### Model Requirements
- **Chat Completion Support**: All models must support the Chat Completion API
- **Message Format**: Models should understand role-based conversation structure
- **Instruction Following**: Prefer instruction-tuned models for better responses
- **Compatibility Check**: Verify model support at https://huggingface.co/models

#### API Strategy


### Security Benefits
- **Server-side API Keys**: Never exposed to frontend/browser
- **CORS Protection**: Controlled access from specific origins
- **API Throttling**: Configurable rate limiting with queue overflow protection
  - Default: 1 request per second (THROTTLING_INTERVAL=1000ms)
  - Maximum 15 queued requests (THROTTLING_QUEUE_LENGTH=15)
  - Singleton APIThrottler class manages request queue
  - Automatic request queuing for burst traffic
  - Queue overflow rejection prevents resource exhaustion
- **Input Validation**: Character limits enforced (VITE_MAX_MESSAGE_SIZE)
- **Conversation Limits**: Maximum user interactions configurable (MAX_USER_MESSAGES)
- **Error Sanitization**: Sensitive details not exposed to client

### User Interaction Flow

### Routing & Navigation
1. **Root Access**: User lands at `/` → redirected to `/{lang}/` based on browser language or saved preference
2. **Language Detection**: Checks localStorage → browser language → defaults to English
3. **Route Structure**:
   - `/{lang}/` - Landing page (if chat route configured differently) or Chat interface (default)
   - `/{lang}/about` - About page
   - `/{lang}/services` - Services page
   - `/{lang}/products` - Products page
   - `/{lang}/pricing` - Pricing page
   - `/{lang}/contact` - Contact page
   - Configurable chat route via `VITE_CHAT_ROUTE` (default: `/`)
4. **Navigation Menu**: Hamburger menu (mobile) or desktop navigation bar for static pages
5. **Language Switching**: LanguageSwitcher component updates locale and redirects to corresponding route

### Model Selection Process
1. **Initial Load**: Default model from `VITE_DEFAULT_MODEL` auto-selected (supports provider prefix)
2. **Model Selection**: User clicks dropdown to choose preferred LLM from any provider
3. **Persistence**: Selected model saved to sessionStorage
4. **Visual Feedback**: Dropdown shows user-friendly model names with provider labels
5. **Error Handling**: Model errors displayed with dismissal option

### Chat Interaction
1. **Language Selection**: UI language determined by `VITE_CHAT_LANGUAGE` (en/pl)
2. **Welcome Message**: Bilingual welcome message displayed from `assistant_start_message_{lang}.md` (not sent to LLM)
3. **Model Context**: Selected model (with provider) passed with each API request
4. **Provider Routing**: Backend factory routes to appropriate provider (HuggingFace, OpenAI, or Anthropic)
5. **Message Limitation**: Configurable via MAX_USER_MESSAGES (default: 20 interactions)
6. **Input Controls**: Character limit enforced with visual feedback (VITE_MAX_MESSAGE_SIZE)
7. **Domain Specialization**: Custom system prompts with CHATBOT_DOMAIN_EXPERTISE
8. **RAG Enhancement**: Optional context injection from vector store (when ENABLE_RAG=true)
9. **Response Generation**: AI responds using selected model with configured token limits
10. **Conversation End**: When limit reached:
   - Backend returns message with `conversationEnded: true` flag
   - Frontend displays bilingual end message from `assistant_end_message_{lang}.md`
   - Message input becomes disabled with localized "Conversation has ended" placeholder
   - End message styled with red/pink gradient to indicate closure
   - User can still view full conversation history
11. **Session Persistence**: Both messages and model selection persist during session

## Error Handling Strategy

### Error Types
1. **Network Errors**: Connection failures, timeouts
2. **API Errors**: Invalid responses, rate limiting, authentication
3. **Validation Errors**: Invalid input, configuration errors
4. **Storage Errors**: SessionStorage quota exceeded

### Error Display
- **Toast Notifications**: For temporary errors
- **Inline Messages**: For input validation errors
- **Retry Mechanisms**: For network and temporary API errors
- **Fallback UI**: For critical errors

## Performance Considerations

### Optimization Strategies
1. **Message Virtualization**: For large chat histories
2. **Debounced Input**: Prevent excessive API calls
3. **Request Caching**: Cache identical requests
4. **Lazy Loading**: Code splitting for components
5. **Memory Management**: Clean up old messages when limit exceeded

### Bundle Size Management
- Tree shaking for unused code
- Dynamic imports for large dependencies
- Minimal external dependencies
- CSS optimization

## Security Considerations

### Data Protection
- API keys stored in environment variables only
- No sensitive data in localStorage/sessionStorage
- Input sanitization for XSS prevention
- HTTPS enforcement for production

### API Security
- API key validation before requests
- Request rate limiting
- Input length validation
- Error message sanitization

## Implemented Features ✅

1. **Multi-Provider LLM Support**: HuggingFace ✅, OpenAI ✅ (Anthropic infrastructure ready)
2. **Bilingual Chat Interface**: English/Polish via `VITE_CHAT_LANGUAGE`
3. **Multilingual Static Pages**: i18n with react-i18next (en/pl)
4. **SocialBar**: Configurable contact icons (phone, email, video, social media)
5. **Navigation**: Hamburger menu (mobile) + desktop navigation bar
6. **Static Pages**: Landing, About, Services, Products, Pricing, Contact
7. **SEO**: Dynamic meta tags, Open Graph, structured data, canonical URLs
8. **Legal Info Modal**: Bilingual legal information display
9. **RAG**: Optional context injection from vector store
10. **API Throttling**: Configurable rate limiting with queue management
11. **Browser History Routing**: Clean URLs without hash fragments

## Future Enhancements
1. **Anthropic Provider**: Complete Phase 3 by implementing AnthropicProvider.ts
2. **Export/Import**: Chat history export functionality
3. **Themes**: Dark/light mode toggle
4. **Voice Input**: Speech-to-text functionality
5. **Cloud Storage**: Persistent chat history across sessions
6. **Advanced RAG**: Expand vector store with larger document collections
7. **Additional Languages**: Extend beyond English/Polish



## Development Guidelines

### Code Organization
```
src/
├── components/
│   ├── Header/
│   ├── ChatArea/
│   ├── MessageInput/
│   ├── Message/
│   └── Footer/
├── contexts/
│   └── MessageContext.tsx
├── services/
│   ├── chatService.ts
│   ├── modelService.ts
│   ├── predefinedMessageService.ts
│   └── storageService.ts
├── types/
│   └── index.ts
├── utils/
│   └── helpers.ts
└── styles/
    └── globals.css
```

### Coding Standards
- TypeScript strict mode enabled
- ESLint configuration enforced
- Component-based architecture
- Custom hooks for reusable logic
- Proper error boundaries
- Comprehensive type definitions

### Testing Strategy
- Unit tests for services and utilities
- Component testing with React Testing Library
- Integration tests for API interactions
- E2E tests for critical user flows
- Error scenario testing

---

## Code Quality Analysis

### Actual Errors
✅ **No TypeScript compilation errors detected** - All type definitions are valid and the codebase compiles successfully.

### Potential Issues & Improvement Opportunities

#### 🔴 Critical Issues

None

#### 🟡 Medium Priority Issues

1. **Race Condition in Message Context** (`src/contexts/ChatContext.tsx`) - ✅ FIXED
   - **Location**: Lines 95-99 (now fixed)
   - **Issue**: `currentMessages` uses `state.messages` which may be stale during async operation
   - **Risk**: If multiple messages sent rapidly, context might not reflect latest state
   - **Example**:
     ```typescript
     const currentMessages = [...state.messages, userMessage];  // state.messages may be outdated
     ```
   - **Impact**: Medium - Could result in lost messages or duplicate messages in context
   - **Solution Implemented**:
     - Added `useRef` to track latest messages synchronously
     - Ref is updated via `useEffect` whenever messages change
     - `sendMessage` now uses `messagesRef.current` instead of `state.messages`
     - This ensures we always have the latest messages even during rapid sends

2. **Missing useEffect Dependencies** (`src/contexts/ChatContext.tsx`, `src/contexts/ModelSelectionContext.tsx`) - ✅ FIXED
    - **Location**: ChatContext.tsx lines 55-57, ModelSelectionContext.tsx lines 17-22
    - **Issue**: useEffect hooks missing dependency arrays or exhaustive dependencies
    - **Risk**: 
      - ChatContext: `loadMessageHistory()` recreated on every render, causing infinite loops
      - ModelSelectionContext: `availableModels` used but not in dependency array
    - **Example**:
      ```typescript
      useEffect(() => {
        loadMessageHistory();  // loadMessageHistory changes every render
      }, []);  // Missing loadMessageHistory in deps
      ```
    - **Impact**: Medium - Potential infinite re-renders, stale closures, or unexpected behavior
    - **Solution Implemented**:
      - ChatContext: Moved `loadMessageHistory` logic directly into useEffect to eliminate stale closure
      - ModelSelectionContext: Removed `availableModels` from dependency array (stable from useState) with eslint-disable comment

#### 🟢 Low Priority Issues

3. **Silent Error Handling in RAG** (`netlify/functions/utils/ragUtils.ts`)
   - **Location**: Lines 12, 68, 218
   - **Issue**: Empty catch blocks without logging
   - **Example**:
     ```typescript
     } catch {
       return '/tmp';  // Silent failure
     }
     ```
   - **Impact**: Low - Fallbacks work, but debugging is harder
   - **Recommendation**: Add minimal logging for troubleshooting

4. **Console Logging in Frontend Production** (`src/**`)
    - **Location**: Multiple files (ChatContext.tsx lines 71, 103; chatService.ts line 61; storageService.ts lines 14, 29, 38, 49, 60, 68, 77)
    - **Issue**: `console.error()` calls in production frontend code expose internal errors to users
    - **Risk**: Information leakage, console pollution in production
    - **Example**:
      ```typescript
      } catch (error) {
        console.error('Failed to save messages to sessionStorage:', error);
      }
      ```
    - **Impact**: Low - No functional impact, but unprofessional and potential security concern
    - **Recommendation**: Create frontend logger utility similar to backend logger, or use Sentry/similar service

5. **No Error Boundary Component** (`src/`)
    - **Location**: Missing from component tree
    - **Issue**: React errors will crash entire app, no graceful degradation
    - **Risk**: White screen of death for users on component errors
    - **Impact**: Low-Medium - Rare but catastrophic when it happens
    - **Recommendation**: Implement React Error Boundary wrapping App component

#### 🔵 Potential Improvements

6. **Storage Quota Handling** (`src/services/storageService.ts`)
    - **Location**: Lines 6-15
    - **Issue**: `saveMessages()` doesn't handle QuotaExceededError explicitly
    - **Recommendation**: Add specific catch for QuotaExceededError with cleanup strategy (e.g., remove oldest messages)

8. **Missing Null Safety in RAG Search** (`netlify/functions/chat.ts`)
    - **Location**: Line 171
    - **Issue**: `.find()` returns undefined but code uses `|| ''` (correct but implicit)
    - **Recommendation**: More explicit undefined handling for clarity

9. **Hardcoded Fallback Values** (`src/contexts/ChatContext.tsx`, `netlify/functions/chat.ts`)
    - **Location**: ChatContext line 98 (`'deepseek-ai/DeepSeek-V3-0324'`), chat.ts line 61
    - **Issue**: Model IDs hardcoded instead of referencing central configuration
    - **Recommendation**: Import from modelService to maintain single source of truth

10. **ReactMarkdown Dependency Overhead** (`src/components/Message.tsx`)
    - **Location**: Line 21
    - **Issue**: Full markdown parser (~47KB gzipped) for basic text formatting
    - **Risk**: Unnecessary bundle size for simple use case
    - **Recommendation**: Consider lightweight alternative if only basic formatting needed (bold, italic, links)

11. **No Message Retry Mechanism** (`src/contexts/ChatContext.tsx`)
    - **Location**: Lines 92-117
    - **Issue**: Failed messages can't be retried by user
    - **Recommendation**: Store failed message IDs and add retry button in UI

12. **Magic Numbers in Code** (`netlify/functions/chat.ts`, `src/components/MessageInput.tsx`)
    - **Location**: MessageInput line 18 (50, 0), chat.ts line 87
    - **Issue**: Hardcoded threshold values without explanation
    - **Example**:
      ```typescript
      const isNearLimit = remainingChars <= 50;  // Why 50?
      const isAtLimit = remainingChars <= 0;
      ```
    - **Recommendation**: Extract to named constants with comments explaining thresholds

### Security Considerations

✅ **Strengths:**
- API keys properly stored server-side
- CORS headers configured
- Request throttling prevents abuse
- Input validation with character limits
- No sensitive data in browser storage

⚠️ **Potential Concerns:**
- CORS allows all origins (`*`) - consider restricting in production
- No request authentication/authorization
- No XSS sanitization on user input (relies on framework)
- Console logs may expose system information

### Performance Considerations

✅ **Strengths:**
- Efficient throttling mechanism
- SessionStorage for client-side caching
- Minimal re-renders with React Context
- Type guards prevent runtime type checks

⚠️ **Potential Bottlenecks:**
- No message pagination (loads entire history)
- RAG searches all documents linearly (O(n) complexity)
- No caching for repeated RAG queries
- Vector store loaded from file system on every RAG request

### Code Maintainability

✅ **Strengths:**
- Strong TypeScript typing throughout
- Clear component separation
- Centralized configuration
- Consistent error handling patterns

⚠️ **Areas for Improvement:**
- Mixed coding styles (some with semicolons, some without)
- Inconsistent comment density
- No JSDoc documentation for public APIs
- TODO comment not addressed (line 103 in chat.ts)

## Deployment

### Netlify Deployment Architecture

#### Frontend (Static Site)
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Build Environment**: Node.js 18+
- **Static Assets**: React SPA with optimized bundles

#### Backend (Serverless Functions)
- **Functions Directory**: `netlify/functions`
- **Runtime**: Node.js 18
- **Bundler**: esbuild (configured in netlify.toml)
- **Dependencies**: @huggingface/inference, @netlify/functions

#### Configuration Files
```toml
# netlify.toml
[build]
  command = "npm run build"
  functions = "netlify/functions"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[functions]
  node_bundler = "esbuild"
```

#### Environment Variables Setup
1. **Local Development**: `.env.local` file
2. **Production**: Netlify Dashboard → Site Settings → Environment variables
3. **Security**: API keys stored server-side only

#### Benefits of Netlify Functions
- **Automatic Scaling**: Handles traffic spikes automatically
- **Global CDN**: Fast response times worldwide
- **Zero Configuration**: Built-in HTTPS, custom domains
- **Cost Effective**: Pay-per-execution model
- **Integration**: Seamless with static site deployment

### Build Process
1. Install dependencies (`npm install`)
2. TypeScript compilation check
3. Vite production build (frontend)
4. Functions bundling (esbuild)
5. Asset optimization and deployment

This design provides a solid foundation for building a scalable, maintainable AI-powered Virtual Assistant application that meets all the specified requirements while allowing for future enhancements.

---



