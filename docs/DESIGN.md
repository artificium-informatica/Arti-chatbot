# AI-powered Virtual Assistant Application Design

## Overview

Single-page React + TypeScript AI-powered Virtual Assistanta pplication with clean, responsive UI. **UI fully implemented**, backend integration pending.

## Architecture

```
Frontend (React + TypeScript) ✅ DONE
├── Header (dark theme) ✅
├── ChatArea (scrollable, white bg) ✅  
├── MessageInput (with React Icons) ✅
└── Footer (company link) ✅

Backend Integration 🔄 PENDING
├── Netlify Serverless Functions
├── HuggingFace API
├── SessionStorage persistence
└── Environment configuration
```

## Technology Stack

- **Frontend**: React 19.1.1 + TypeScript + Vite ✅
- **Styling**: CSS with responsive design ✅
- **Icons**: React Icons ✅
- **Backend**: Netlify Functions ✅
- **LLM**: Multi-provider architecture (HuggingFace ✅, OpenAI ✅, Anthropic planned)
- **Storage**: SessionStorage ✅

## Current Implementation ✅

**UI Components (Complete)**
```
src/components/
├── Header.tsx - Dark header with "AI-powered Virtual Assistant" title
├── ChatArea.tsx - Scrollable white background with mock messages  
├── Message.tsx - User/assistant message bubbles with avatars
├── MessageInput.tsx - Input field with React Icons send button
└── Footer.tsx - Company branding with LinkedIn link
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

Frontend (exposed to browser):
- `VITE_DEFAULT_MODEL` - Default model with optional provider prefix (e.g., `openai:gpt-4o-mini`)
- `VITE_AVAILABLE_MODELS` - Comma-separated models with optional provider prefixes
- `VITE_SHOW_LLM_SELECTION` - Enable model selection UI
- `VITE_MAX_MESSAGE_SIZE` - Character limit for user messages
- `VITE_CHAT_LANGUAGE` - UI language ('en' or 'pl')
- `VITE_CHATBOT_NAME` - Chatbot display name
- `VITE_CHAT_ROUTE` - Chat interface route path (default: '/')

Backend (secure):
- Provider API keys: `HUGGINGFACE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` (at least one required)
- `MAX_USER_MESSAGES` - Conversation length limit
- `OUTPUT_TOKENS_LIMIT` - Token limit for responses
- `ENABLE_RAG` - Enable Retrieval-Augmented Generation
- `CUSTOM_SYSTEM_PROMPT` - Enable custom system prompts
- `CHATBOT_DOMAIN_EXPERTISE` - Domain specialization
- `THROTTLING_INTERVAL` / `THROTTLING_QUEUE_LENGTH` - API rate limiting

See `.env.local.example` for full details and legacy variable support.

## Deployment
- **Frontend**: Static hosting (Netlify) 
- **Backend**: Netlify Functions 
- **Domain**: HTTPS with custom domain 

