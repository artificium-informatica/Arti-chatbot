# AI Chatbot Widget Application Design

## Overview

React + TypeScript embeddable AI chatbot widget with multilingual support (en/pl) and multi-provider LLM integration. **Widget-only, production-ready for customer deployments.**

## Architecture

```
Frontend (React + TypeScript + i18n) ✅
├── Widget Interface (bilingual)
│   ├── WidgetHeader
│   ├── ChatArea (scrollable)
│   ├── MessageInput with model selection
│   ├── WidgetFooter
│   └── Legal Info Modal
├── Widget Launcher (widget.ts → widget.js)
│   ├── Floating button
│   ├── iframe integration
│   └── postMessage communication
└── Routing (React Router for /widget route)

Backend (Netlify Functions) ✅
├── Multi-provider LLM (HuggingFace, OpenAI)
├── API Throttling & Rate Limiting
├── RAG (optional context injection)
├── Custom System Prompts
└── Domain Expertise Augmentation
```

## Technology Stack

- **Frontend**: React 19.1.1 + TypeScript + Vite ✅
- **Styling**: CSS with responsive design ✅
- **Icons**: React Icons ✅
- **Routing**: React Router DOM (for /widget route) ✅
- **i18n**: react-i18next (en/pl) ✅
- **Backend**: Netlify Functions ✅
- **LLM**: Multi-provider architecture (HuggingFace ✅, OpenAI ✅, Anthropic planned)
- **Storage**: SessionStorage ✅
- **Widget**: Embeddable via script tag + iframe ✅

## Current Implementation ✅

**UI Components (Complete)**
```
src/components/
├── ChatArea.tsx - Scrollable white background with messages  
├── Message.tsx - User/assistant message bubbles
├── MessageInput.tsx - Input field with send button
├── WidgetLayout.tsx - Widget container
├── WidgetHeader.tsx - Widget header with branding
├── WidgetFooter.tsx - Widget footer
├── LegalInfoModal.tsx - Legal information modal
├── WelcomeMessage.tsx - Bilingual welcome
├── EndMessage.tsx - Bilingual end message
├── ModelSelector.tsx - LLM model selection
└── ModelErrorAlert.tsx - Model error display

src/widget.ts - Launcher script (→ widget.js)
```

**Data Models**
```typescript
interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  status?: 'pending' | 'completed' | 'error';
}
```

## Backend Architecture ✅

**Provider-Based LLM Integration**
- Strategy Pattern for swappable inference providers
- Factory Pattern for automatic provider selection and model inference
- Unified API throttling across all providers
- HuggingFace provider implemented (Phase 1 ✅)
- OpenAI provider implemented (Phase 2 ✅)
- Anthropic provider infrastructure ready (Phase 3 pending)

**Required Environment Variables**

Frontend (exposed to browser - VITE_ prefix):
- `VITE_DEFAULT_MODEL` - Default model with optional provider prefix
- `VITE_AVAILABLE_MODELS` - Comma-separated models with optional provider prefixes
- `VITE_SHOW_LLM_SELECTION` - Enable model selection UI
- `VITE_MAX_MESSAGE_SIZE` - Character limit for user messages
- `VITE_CHAT_LANGUAGE` - Chat UI language ('en' or 'pl')
- `VITE_CHATBOT_NAME` - Chatbot display name
- `VITE_COMPANY_NAME` - Customer company name
- `VITE_COMPANY_WEBSITE` - Customer website URL
- `VITE_CHAT_ROUTE` - Widget route path (default: '/widget')
- Widget appearance:
  - `VITE_CHATBOT_ICON` - Icon filename
  - `VITE_WIDGET_BUTTON_SUBTITLE` - Button subtitle text
  - `VITE_WIDGET_BUTTON_CTA` - Call-to-action text
  - `VITE_WIDGET_POSITION` - Position (bottom-right, bottom-left, etc.)
  - `VITE_WIDGET_WIDTH` - Widget width in pixels
  - `VITE_WIDGET_HEIGHT` - Widget height in pixels

Backend (secure - no VITE_ prefix):
- Provider API keys: `HUGGINGFACE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` (≥1 required)
- `MAX_USER_MESSAGES` - Conversation length limit
- `OUTPUT_TOKENS_LIMIT` - Token limit for responses
- `ENABLE_RAG` - Enable Retrieval-Augmented Generation
- `CUSTOM_SYSTEM_PROMPT` - Enable custom system prompts
- `CHATBOT_DOMAIN_EXPERTISE` - Domain specialization
- `THROTTLING_INTERVAL` / `THROTTLING_QUEUE_LENGTH` - API rate limiting

See `.env.local.example` for full details and legacy variable support.

## Deployment
- **Frontend**: Static widget hosting (Netlify per customer)
- **Backend**: Netlify Functions 
- **Integration**: HTTPS widget.js script + iframe
- **Deployment Model**: Separate Netlify site per customer 

