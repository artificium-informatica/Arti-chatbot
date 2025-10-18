# AI-powered Virtual Assistant Application Design

## Overview

React + TypeScript AI-powered Virtual Assistant application with multilingual support (en/pl), static pages, SEO optimization, and multi-provider LLM integration. **Fully implemented and production-ready.**

## Architecture

```
Frontend (React + TypeScript + i18n) ✅
├── Chat Interface (bilingual)
│   ├── Header with navigation
│   ├── ChatArea (scrollable)
│   ├── MessageInput with model selection
│   ├── SocialBar (configurable icons)
│   └── Footer
├── Static Pages (multilingual)
│   ├── Landing Page
│   ├── About / Services / Products / Pricing / Contact
│   ├── Language Switcher
│   └── Navigation Menu (mobile + desktop)
└── Routing (React Router, browser history)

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
- **Routing**: React Router DOM (browser history mode) ✅
- **i18n**: react-i18next (en/pl) ✅
- **Backend**: Netlify Functions ✅
- **LLM**: Multi-provider architecture (HuggingFace ✅, OpenAI ✅, Anthropic planned)
- **Storage**: SessionStorage ✅
- **SEO**: Dynamic meta tags, structured data ✅

## Current Implementation ✅

**UI Components (Complete)**
```
src/components/
├── Header.tsx - Dark header with title and navigation
├── ChatArea.tsx - Scrollable white background with messages  
├── Message.tsx - User/assistant message bubbles
├── MessageInput.tsx - Input field with send button
├── Footer.tsx - Company branding (chat view)
├── FooterStatic.tsx - Footer for static pages
├── SocialBar.tsx - Configurable contact icons
├── NavigationMenu.tsx - Hamburger menu (mobile)
├── DesktopNavigation.tsx - Desktop menu
├── HamburgerButton.tsx - Menu toggle button
├── LanguageSwitcher.tsx - Language selector (en/pl)
├── LegalInfoModal.tsx - Legal information modal
├── WelcomeMessage.tsx - Bilingual welcome
├── EndMessage.tsx - Bilingual end message
├── ModelSelector.tsx - LLM model selection
├── ModelErrorAlert.tsx - Model error display
└── CTAButton.tsx - Call-to-action button

src/pages/
├── LandingPage.tsx - Home landing page
├── AboutPage.tsx - About page
├── ServicesPage.tsx - Services page
├── ProductsPage.tsx - Products page
├── PricingPage.tsx - Pricing page
├── ContactPage.tsx - Contact page
└── PageLayout.tsx - Static page wrapper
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
- `VITE_DEFAULT_MODEL` - Default model with optional provider prefix
- `VITE_AVAILABLE_MODELS` - Comma-separated models with optional provider prefixes
- `VITE_SHOW_LLM_SELECTION` - Enable model selection UI
- `VITE_MAX_MESSAGE_SIZE` - Character limit for user messages
- `VITE_CHAT_LANGUAGE` - Chat UI language ('en' or 'pl')
- `VITE_CHATBOT_NAME` - Chatbot display name
- `VITE_CHAT_ROUTE` - Chat route path (default: '/')
- `VITE_ENABLE_STATIC_PAGES` - Enable/disable static pages
- `VITE_ENABLE_NAVIGATION_MENU` - Show/hide navigation menu
- `VITE_SOCIAL_ICONS_ORDER` - SocialBar icon order (max 4)
- `VITE_SOCIAL_*` - Contact info (phone, email, video, social links)

Backend (secure):
- Provider API keys: `HUGGINGFACE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` (≥1 required)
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

