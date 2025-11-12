# Project Split Plan: Static Pages vs Widget

**Date:** November 10, 2025  
**Status:** Planning Phase  
**Goal:** Split monolithic application into two independent repositories

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Target Architecture](#target-architecture)
3. [Repository Structure](#repository-structure)
4. [File Distribution Matrix](#file-distribution-matrix)
5. [Dependencies Management](#dependencies-management)
6. [Migration Steps](#migration-steps)
7. [Environment Variables Split](#environment-variables-split)
8. [Deployment Strategy](#deployment-strategy)
9. [Testing Strategy](#testing-strategy)
10. [Rollout Plan](#rollout-plan)

---

## Executive Summary

### Current State
- **Single monolithic repository** with mixed concerns
- Static company website + embeddable widget + shared backend
- ~50+ components, 7 services, full Netlify Functions backend
- Multilingual support (en/pl)
- SEO optimization for static pages

### Target State

#### Repository 1: `artificium-informatica-website` (Company Website)
- **Purpose:** Company marketing website with SEO
- **Hosting:** Single Netlify deployment at your company domain
- **Content:** Landing page, About, Services, Products, Pricing, Contact
- **Backend:** Minimal or none (possibly just contact form)
- **Size:** Lightweight (~15-20 files)

#### Repository 2: `ai-chatbot-widget` (Customer Widget)
- **Purpose:** Embeddable chat widget for customer websites
- **Hosting:** Separate Netlify deployment per customer
- **Content:** Chat interface, LLM integration, RAG, throttling
- **Backend:** Full Netlify Functions with chat.ts and all utilities
- **Size:** Full-featured (~40+ files)

### Key Benefits
✅ **Independent deployment cycles**  
✅ **Clear separation of concerns**  
✅ **Easier maintenance** (widget changes don't affect website)  
✅ **Better security** (widget API keys isolated)  
✅ **Scalable customer onboarding** (clone widget repo per customer)  
✅ **Reduced complexity** (each repo has single purpose)

---

## Target Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  GIT REPOSITORY 1: artificium-informatica-website           │
│  Purpose: Company marketing website                          │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React + TypeScript)                              │
│  ├── Static Pages (About, Services, Products, etc.)         │
│  ├── SEO optimization (meta tags, structured data)          │
│  ├── i18n support (en/pl)                                   │
│  ├── Navigation & Header components                         │
│  └── Social bar & Footer                                    │
│                                                              │
│  Backend (Minimal or None)                                  │
│  └── Optional: Contact form handler (Netlify Function)      │
│                                                              │
│  Deployment: Single Netlify site                            │
│  URL: https://artificiuminformatica.pl                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  GIT REPOSITORY 2: ai-chatbot-widget                        │
│  Purpose: Embeddable AI chat widget (per-customer)          │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React + TypeScript)                              │
│  ├── Chat Interface (ChatArea, Message, MessageInput)       │
│  ├── Widget Layout (WidgetHeader, WidgetFooter)             │
│  ├── Model Selection UI                                     │
│  ├── Welcome/End Messages                                   │
│  ├── Widget Launcher (widget.ts → widget.js)                │
│  └── i18n support (single language per deployment)          │
│                                                              │
│  Backend (Full Netlify Functions)                           │
│  ├── chat.ts (main LLM orchestration)                       │
│  ├── Multi-provider support (HuggingFace, OpenAI, etc.)     │
│  ├── RAG utilities (vector search, embeddings)              │
│  ├── API throttling & rate limiting                         │
│  ├── Custom system prompts                                  │
│  ├── Domain expertise augmentation                          │
│  └── Logging & error handling                               │
│                                                              │
│  Deployment: Separate Netlify site per customer             │
│  URL: https://customer-{name}-widget.netlify.app            │
│  Integration: <script src="https://...widget.js"></script>  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  OPTIONAL: Link Between Projects                            │
├─────────────────────────────────────────────────────────────┤
│  Company website can include WidgetScript component         │
│  to embed the widget on its own pages (demo/testing)        │
│                                                              │
│  <WidgetScript src="https://demo-widget.netlify.app" />     │
└─────────────────────────────────────────────────────────────┘
```

---

## Repository Structure

### Repository 1: `artificium-informatica-website`

```
artificium-informatica-website/
├── .github/
│   └── copilot-instructions.md (simplified for website)
├── docs/
│   ├── README.md (website-specific)
│   ├── REQUIREMENTS.md (static pages only)
│   ├── DESIGN.md (website architecture)
│   ├── SEO.md (keep as-is)
│   └── MARKETING.md (keep as-is)
├── public/
│   ├── favicon.ico
│   ├── og_image.jpg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── founder_photo.jpg
│   ├── google_ml_certificate.png
│   ├── expinit_small.png
│   └── AI_logo_blue.svg
├── src/
│   ├── assets/ (website-specific images)
│   ├── components/
│   │   ├── Header.tsx + .css
│   │   ├── Footer.tsx + .css (or FooterStatic.tsx)
│   │   ├── SocialBar.tsx + .css
│   │   ├── LanguageSwitcher.tsx + .css
│   │   ├── NavigationMenu.tsx + .css
│   │   ├── DesktopNavigation.tsx + .css
│   │   ├── HamburgerButton.tsx + .css
│   │   ├── CTAButton.tsx + .css
│   │   └── WidgetScript.tsx (optional, for demo)
│   ├── pages/
│   │   ├── PageLayout.tsx
│   │   ├── LandingPage.tsx + .css
│   │   ├── AboutPage.tsx + .css
│   │   ├── ServicesPage.tsx + .css
│   │   ├── ProductsPage.tsx + .css
│   │   ├── PricingPage.tsx + .css
│   │   ├── ContactPage.tsx + .css
│   │   └── ArtiPage.tsx + .css
│   ├── services/
│   │   ├── seoService.ts
│   │   ├── socialConfigService.ts
│   │   └── languageService.ts (if needed)
│   ├── i18n/
│   │   └── config.ts
│   ├── locales/
│   │   ├── en/ (translation.json)
│   │   └── pl/ (translation.json)
│   ├── styles/ (global styles)
│   ├── App.tsx (simplified - no widget route)
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── tools/
│   ├── generate-seo-with-content.cjs
│   ├── copy-seo-files.cjs
│   └── verify-seo-files.cjs
├── netlify.toml (minimal config)
├── index.html
├── package.json (reduced dependencies)
├── vite.config.ts (single build target)
├── tsconfig.json
├── eslint.config.js
└── README.md

REMOVED FROM WEBSITE:
- ❌ All chat-related components (ChatArea, Message, MessageInput, etc.)
- ❌ Widget components (WidgetLayout, WidgetHeader, WidgetFooter)
- ❌ Chat contexts (ChatContext, ModelSelectionContext)
- ❌ Chat services (chatService, modelService, storageService, predefinedMessageService)
- ❌ Widget launcher (widget.ts)
- ❌ All Netlify Functions backend
- ❌ RAG utilities and vector stores
- ❌ LLM provider integrations
- ❌ Chat-related markdown files (assistant messages)
```

### Repository 2: `ai-chatbot-widget`

```
ai-chatbot-widget/
├── .github/
│   └── copilot-instructions.md (widget-focused)
├── docs/
│   ├── README.md (widget-specific)
│   ├── REQUIREMENTS.md (chat & widget only)
│   ├── DESIGN.md (widget architecture)
│   ├── DESIGN_FULL.md (detailed widget design)
│   ├── WIDGET_DESIGN.md (keep as-is)
│   ├── CHAT_LANGUAGE_SUPPORT_DESIGN.md
│   └── UI_CUSTOMIZATION_GUIDE.md
├── public/
│   ├── favicon.ico
│   ├── Arti_icon.png (chatbot avatar)
│   ├── arti_chatbot_screenshot.png
│   ├── assistant_start_message_en.md
│   ├── assistant_start_message_pl.md
│   ├── assistant_end_message_en.md
│   ├── assistant_end_message_pl.md
│   ├── legal_info_en.md
│   ├── legal_info_pl.md
│   └── test-widget.html
├── netlify/
│   └── functions/
│       ├── chat.ts (main handler)
│       ├── package.json
│       ├── data/
│       │   ├── custom_system_prompt_en.md
│       │   └── custom_system_prompt_pl.md
│       ├── providers/
│       │   ├── Provider.ts
│       │   ├── ProviderFactory.ts
│       │   ├── HuggingFaceProvider.ts
│       │   └── OpenAIProvider.ts
│       ├── types/
│       │   └── chat.ts
│       └── utils/
│           ├── apiThrottler.ts
│           ├── logger.ts
│           ├── messageAugmenter.ts
│           ├── ragUtils.ts
│           └── systemPromptLoader.ts
├── src/
│   ├── assets/ (widget-specific images)
│   ├── components/
│   │   ├── ChatArea.tsx + .css
│   │   ├── Message.tsx + .css
│   │   ├── MessageInput.tsx + .css
│   │   ├── WelcomeMessage.tsx + .css
│   │   ├── EndMessage.tsx + .css
│   │   ├── ModelSelector.tsx + .css
│   │   ├── ModelErrorAlert.tsx
│   │   ├── LegalInfoModal.tsx + .css
│   │   ├── WidgetLayout.tsx
│   │   ├── WidgetHeader.tsx
│   │   └── WidgetFooter.tsx
│   ├── contexts/
│   │   ├── ChatContext.tsx
│   │   ├── chat-context.ts
│   │   ├── ModelSelectionContext.tsx
│   │   ├── model-selection-context.ts
│   │   └── useChat.ts
│   ├── hooks/
│   │   ├── useModelSelection.ts
│   │   └── useWidgetCommunication.ts
│   ├── services/
│   │   ├── chatService.ts
│   │   ├── modelService.ts
│   │   ├── storageService.ts
│   │   ├── predefinedMessageService.ts
│   │   └── languageService.ts
│   ├── types/
│   │   └── (shared TypeScript interfaces)
│   ├── i18n/
│   │   └── config.ts
│   ├── locales/
│   │   ├── en/ (chat translations)
│   │   └── pl/ (chat translations)
│   ├── styles/ (widget-specific)
│   ├── widget.ts (launcher script)
│   ├── App.tsx (minimal - only /widget route)
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── tools/
│   ├── prepare_vectors.js
│   ├── verify_setup.js
│   ├── test_rag_components.ts
│   ├── test-api-throttler.ts
│   ├── count-tokens.ts
│   └── README.md
├── netlify.toml (widget-specific config)
├── index.html
├── package.json (full dependencies)
├── vite.config.ts (widget + launcher builds)
├── tsconfig.json
├── eslint.config.js
└── README.md

REMOVED FROM WIDGET:
- ❌ Static pages (About, Services, Products, etc.)
- ❌ PageLayout component
- ❌ SEO utilities and tools
- ❌ Marketing content
- ❌ Company-specific assets (founder photo, certificates, etc.)
- ❌ Navigation menu (Header with hamburger)
- ❌ Social bar
- ❌ Landing page
- ❌ Language switcher UI (single language per deployment)
```

---

## File Distribution Matrix

### Components Distribution

| Component | Website | Widget | Notes |
|-----------|---------|--------|-------|
| **Chat Components** |
| ChatArea.tsx | ❌ | ✅ | Core chat interface |
| Message.tsx | ❌ | ✅ | Message bubbles |
| MessageInput.tsx | ❌ | ✅ | Input field |
| WelcomeMessage.tsx | ❌ | ✅ | Chat welcome |
| EndMessage.tsx | ❌ | ✅ | Chat ending |
| ModelSelector.tsx | ❌ | ✅ | LLM selection |
| ModelErrorAlert.tsx | ❌ | ✅ | Error display |
| LegalInfoModal.tsx | ❌ | ✅ | Legal info (chat) |
| **Widget Components** |
| WidgetLayout.tsx | ❌ | ✅ | Widget container |
| WidgetHeader.tsx | ❌ | ✅ | Widget header |
| WidgetFooter.tsx | ❌ | ✅ | Widget footer |
| WidgetScript.tsx | ✅ | ❌ | Load widget on website (optional) |
| **Navigation Components** |
| Header.tsx | ✅ | ❌ | Website header |
| Footer.tsx / FooterStatic.tsx | ✅ | ❌ | Website footer |
| NavigationMenu.tsx | ✅ | ❌ | Hamburger menu |
| DesktopNavigation.tsx | ✅ | ❌ | Desktop menu |
| HamburgerButton.tsx | ✅ | ❌ | Menu toggle |
| SocialBar.tsx | ✅ | ❌ | Contact icons |
| LanguageSwitcher.tsx | ✅ | ❌ | Language selector |
| CTAButton.tsx | ✅ | ❌ | Call-to-action |

### Services Distribution

| Service | Website | Widget | Notes |
|---------|---------|--------|-------|
| chatService.ts | ❌ | ✅ | API calls to chat backend |
| modelService.ts | ❌ | ✅ | Model configuration |
| storageService.ts | ❌ | ✅ | SessionStorage management |
| predefinedMessageService.ts | ❌ | ✅ | Welcome/end messages |
| languageService.ts | ✅ | ✅ | i18n utilities (both) |
| seoService.ts | ✅ | ❌ | SEO meta tags |
| socialConfigService.ts | ✅ | ❌ | Social icons config |

### Contexts Distribution

| Context | Website | Widget | Notes |
|---------|---------|--------|-------|
| ChatContext.tsx | ❌ | ✅ | Chat state management |
| ModelSelectionContext.tsx | ❌ | ✅ | Model selection state |
| useChat.ts | ❌ | ✅ | Chat hook |

### Hooks Distribution

| Hook | Website | Widget | Notes |
|------|---------|--------|-------|
| useModelSelection.ts | ❌ | ✅ | Model selection logic |
| useWidgetCommunication.ts | ❌ | ✅ | postMessage handling |

### Pages Distribution

| Page | Website | Widget | Notes |
|------|---------|--------|-------|
| LandingPage.tsx | ✅ | ❌ | Home page |
| AboutPage.tsx | ✅ | ❌ | About us |
| ServicesPage.tsx | ✅ | ❌ | Services |
| ProductsPage.tsx | ✅ | ❌ | Products |
| PricingPage.tsx | ✅ | ❌ | Pricing |
| ContactPage.tsx | ✅ | ❌ | Contact |
| ArtiPage.tsx | ✅ | ❌ | Arti landing |
| PageLayout.tsx | ✅ | ❌ | Page wrapper |

### Backend Distribution

| Backend Component | Website | Widget | Notes |
|-------------------|---------|--------|-------|
| **Netlify Functions** |
| chat.ts | ❌ | ✅ | Main chat handler |
| providers/* | ❌ | ✅ | LLM providers (HF, OpenAI) |
| utils/apiThrottler.ts | ❌ | ✅ | Rate limiting |
| utils/ragUtils.ts | ❌ | ✅ | RAG/vector search |
| utils/logger.ts | ❌ | ✅ | Logging |
| utils/messageAugmenter.ts | ❌ | ✅ | Domain expertise |
| utils/systemPromptLoader.ts | ❌ | ✅ | Custom prompts |
| data/custom_system_prompt_*.md | ❌ | ✅ | System prompts |
| types/chat.ts | ❌ | ✅ | TypeScript types |
| **Optional** |
| contact-form.ts | ✅ | ❌ | Contact form handler (new) |

### Public Assets Distribution

| Asset | Website | Widget | Notes |
|-------|---------|--------|-------|
| favicon.ico | ✅ | ✅ | Both need |
| robots.txt | ✅ | ❌ | SEO only |
| sitemap.xml | ✅ | ❌ | SEO only |
| llms.txt | ✅ | ❌ | SEO only |
| og_image.jpg | ✅ | ❌ | Social sharing |
| founder_photo.jpg | ✅ | ❌ | About page |
| google_ml_certificate.png | ✅ | ❌ | About page |
| expinit_small.png | ✅ | ❌ | About page |
| AI_logo_blue.svg | ✅ | ❌ | Company logo |
| Arti_icon.png | ❌ | ✅ | Chatbot avatar |
| arti_chatbot_screenshot.png | ❌ | ✅ | Widget demo |
| assistant_start_message_*.md | ❌ | ✅ | Chat messages |
| assistant_end_message_*.md | ❌ | ✅ | Chat messages |
| legal_info_*.md | ❌ | ✅ | Legal modal |
| test-widget.html | ❌ | ✅ | Widget testing |

### Documentation Distribution

| Document | Website | Widget | Notes |
|----------|---------|--------|-------|
| README.md | ✅ NEW | ✅ NEW | Separate for each |
| REQUIREMENTS.md | ✅ NEW | ✅ EDIT | Split requirements |
| DESIGN.md | ✅ NEW | ✅ EDIT | Separate designs |
| DESIGN_FULL.md | ❌ | ✅ | Widget details only |
| WIDGET_DESIGN.md | ❌ | ✅ | Widget-specific |
| CHAT_LANGUAGE_SUPPORT_DESIGN.md | ❌ | ✅ | Widget i18n |
| UI_CUSTOMIZATION_GUIDE.md | ❌ | ✅ | Widget customization |
| SEO.md | ✅ | ❌ | Website SEO |
| MARKETING.md | ✅ | ❌ | Website marketing |
| PROJECT_SPLIT_PLAN.md | 📄 | 📄 | This document (reference) |

### Tools Distribution

| Tool | Website | Widget | Notes |
|------|---------|--------|-------|
| generate-seo-with-content.cjs | ✅ | ❌ | SEO generation |
| copy-seo-files.cjs | ✅ | ❌ | SEO files |
| verify-seo-files.cjs | ✅ | ❌ | SEO validation |
| prepare_vectors.js | ❌ | ✅ | RAG setup |
| verify_setup.js | ❌ | ✅ | RAG verification |
| test_rag_components.ts | ❌ | ✅ | RAG testing |
| test-api-throttler.ts | ❌ | ✅ | Throttling test |
| count-tokens.ts | ❌ | ✅ | Token counting |

---

## Dependencies Management

### Website Dependencies (Reduced)

**Core Dependencies:**
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.4",
  "react-icons": "^5.5.0",
  "i18next": "^25.6.0",
  "react-i18next": "^16.1.0",
  "i18next-browser-languagedetector": "^8.2.0"
}
```

**Removed from Website:**
- ❌ `@huggingface/inference`
- ❌ `openai`
- ❌ `compromise`
- ❌ `ml-matrix`
- ❌ `tiktoken`
- ❌ `react-markdown`
- ❌ `@netlify/functions` (if no backend)

**Estimated Size Reduction:** ~50-60% smaller bundle

### Widget Dependencies (Full)

**All Current Dependencies:**
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.4",
  "react-icons": "^5.5.0",
  "i18next": "^25.6.0",
  "react-i18next": "^16.1.0",
  "i18next-browser-languagedetector": "^8.2.0",
  "@huggingface/inference": "^4.8.0",
  "openai": "^6.2.0",
  "compromise": "^14.14.4",
  "ml-matrix": "^6.12.1",
  "tiktoken": "^1.0.22",
  "react-markdown": "^10.1.0"
}
```

**DevDependencies (both repos):**
```json
{
  "@netlify/functions": "^4.2.6",
  "@types/node": "^24.5.2",
  "@types/react": "^19.1.13",
  "@types/react-dom": "^19.1.9",
  "@vitejs/plugin-react": "^5.0.3",
  "eslint": "^9.36.0",
  "netlify-cli": "^23.7.1",
  "ts-node": "^10.9.2",
  "tsx": "^4.20.6",
  "typescript": "~5.8.3",
  "vite": "^7.1.7"
}
```

---

## Environment Variables Split

### Website Environment Variables

```bash
# .env.local.example (artificium-informatica-website)

# ============================================================================
# WEBSITE CONFIGURATION
# ============================================================================

# Language & Localization
VITE_DEFAULT_LANGUAGE=en                    # Default language (en or pl)

# Company Information
VITE_COMPANY_NAME="Artificium Informatica"
VITE_COMPANY_WEBSITE="https://artificiuminformatica.pl"

# Social Media & Contact
VITE_SOCIAL_EMAIL="contact@artificiuminformatica.pl"
VITE_SOCIAL_PHONE="+48-123-456-789"
VITE_SOCIAL_VIDEO_CALL="https://calendly.com/..."
VITE_SOCIAL_LINKEDIN="https://linkedin.com/company/..."
VITE_SOCIAL_GITHUB="https://github.com/..."
VITE_SOCIAL_FACEBOOK="https://facebook.com/..."
VITE_SOCIAL_ICONS_ORDER="email,phone,video,linkedin"

# SEO Configuration (optional overrides)
VITE_SITE_URL="https://artificiuminformatica.pl"
VITE_SITE_NAME="Artificium Informatica"

# Optional: Widget Demo Integration
# If you want to show the widget on your company website
VITE_DEMO_WIDGET_URL="https://demo-widget.netlify.app"
VITE_SHOW_WIDGET_DEMO=true

# Navigation
VITE_ENABLE_STATIC_PAGES=true
VITE_ENABLE_NAVIGATION_MENU=true
```

**Removed from Website:**
- ❌ All chat-related variables
- ❌ LLM configuration
- ❌ Widget styling variables
- ❌ Backend API keys
- ❌ Throttling configuration
- ❌ RAG settings
- ❌ Model selection

### Widget Environment Variables

```bash
# .env.local.example (ai-chatbot-widget)

# ============================================================================
# CUSTOMER CONFIGURATION
# Customize these for each customer deployment
# ============================================================================

# LLM Provider API Keys (at least one required)
HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxx
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxx
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxx

# Model Configuration
VITE_DEFAULT_MODEL=huggingface:meta-llama/Llama-3.2-3B-Instruct
VITE_AVAILABLE_MODELS=huggingface:meta-llama/Llama-3.2-3B-Instruct,openai:gpt-4o-mini
VITE_SHOW_LLM_SELECTION=false

# Chatbot Branding
VITE_CHATBOT_NAME="Arti"
VITE_COMPANY_NAME="Customer Company Name"
VITE_COMPANY_WEBSITE="https://customer-website.com"

# Language (single language per deployment)
VITE_DEFAULT_LANGUAGE=en                    # Options: en, pl, es, fr, de, it, pt

# Widget Appearance
VITE_CHATBOT_ICON=Arti_icon.png
VITE_WIDGET_BUTTON_SUBTITLE="Ask our AI assistant!"
VITE_WIDGET_BUTTON_CTA="Ask Arti"
VITE_WIDGET_POSITION=bottom-right
VITE_WIDGET_WIDTH=400
VITE_WIDGET_HEIGHT=600

# Chat Behavior
MAX_USER_MESSAGES=10
VITE_MAX_MESSAGE_SIZE=500
OUTPUT_TOKENS_LIMIT=500

# Features
ENABLE_RAG=true
CUSTOM_SYSTEM_PROMPT=true
CHATBOT_DOMAIN_EXPERTISE="customer service and support"

# API Rate Limiting (per customer tier)
THROTTLING_INTERVAL=2000                    # Milliseconds between requests
THROTTLING_QUEUE_LENGTH=5                   # Max concurrent requests

# Advanced (rarely changed)
VITE_ENABLE_STATIC_PAGES=false
VITE_ENABLE_NAVIGATION_MENU=false
VITE_CHAT_ROUTE=/widget
```

**Removed from Widget:**
- ❌ SEO variables (not needed)
- ❌ Social media config (not needed)
- ❌ Marketing variables

---

## Migration Steps

### Phase 1: Preparation (1-2 hours)

**1.1. Create New Repositories**

```powershell
# Create website repo
cd "c:\ważne dokumenty\nasze dokumenty\nowa praca\projekty"
git clone artificium-informatica-webpage artificium-informatica-website
cd artificium-informatica-website
git remote remove origin
git remote add origin https://github.com/krzysztofkucmierz/artificium-informatica-website.git

# Create widget repo
cd ..
git clone artificium-informatica-webpage ai-chatbot-widget
cd ai-chatbot-widget
git remote remove origin
git remote add origin https://github.com/krzysztofkucmierz/ai-chatbot-widget.git
```

**1.2. Initial Cleanup**

In each repo, create a clean slate:
- Remove `.git` history if starting fresh
- Create new initial commit
- Document split in README

### Phase 2: Website Repository Setup (2-3 hours)

**2.1. Remove Widget Code**

```powershell
cd artificium-informatica-website

# Remove widget components
Remove-Item -Recurse -Force src\components\ChatArea.*
Remove-Item -Recurse -Force src\components\Message.*
Remove-Item -Recurse -Force src\components\MessageInput.*
Remove-Item -Recurse -Force src\components\WelcomeMessage.*
Remove-Item -Recurse -Force src\components\EndMessage.*
Remove-Item -Recurse -Force src\components\ModelSelector.*
Remove-Item src\components\ModelErrorAlert.tsx
Remove-Item -Recurse -Force src\components\LegalInfoModal.*
Remove-Item src\components\WidgetLayout.tsx
Remove-Item src\components\WidgetHeader.tsx
Remove-Item src\components\WidgetFooter.tsx

# Remove chat contexts
Remove-Item -Recurse -Force src\contexts

# Remove chat services
Remove-Item src\services\chatService.ts
Remove-Item src\services\modelService.ts
Remove-Item src\services\storageService.ts
Remove-Item src\services\predefinedMessageService.ts

# Remove hooks
Remove-Item -Recurse -Force src\hooks

# Remove widget launcher
Remove-Item src\widget.ts

# Remove backend
Remove-Item -Recurse -Force netlify\functions

# Remove widget docs
Remove-Item docs\WIDGET_DESIGN.md
Remove-Item docs\CHAT_LANGUAGE_SUPPORT_DESIGN.md
Remove-Item docs\UI_CUSTOMIZATION_GUIDE.md
Remove-Item docs\DESIGN_FULL.md

# Remove widget tools
Remove-Item tools\prepare_vectors.js
Remove-Item tools\verify_setup.js
Remove-Item tools\test_rag_components.ts
Remove-Item tools\test-api-throttler.ts
Remove-Item tools\count-tokens.ts

# Remove widget assets
Remove-Item public\Arti_icon.png
Remove-Item public\arti_chatbot_screenshot.png
Remove-Item public\assistant_start_message_*.md
Remove-Item public\assistant_end_message_*.md
Remove-Item public\legal_info_*.md
Remove-Item public\test-widget.html
```

**2.2. Update App.tsx (Website)**

```tsx
// src/App.tsx (simplified website version)
import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProductsPage from './pages/ProductsPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import LandingPage from './pages/LandingPage';
import ArtiPage from './pages/ArtiPage';
import './App.css';

// Root redirect component for language detection
function RootRedirect() {
  const { i18n } = useTranslation();
  const savedLocale = localStorage.getItem('user-locale');
  const browserLang = navigator.language.toLowerCase();
  
  let targetLocale = 'en';
  
  if (savedLocale && ['en', 'pl'].includes(savedLocale)) {
    targetLocale = savedLocale;
  } else if (browserLang.startsWith('pl')) {
    targetLocale = 'pl';
  }
  
  localStorage.setItem('user-locale', targetLocale);
  i18n.changeLanguage(targetLocale);
  
  return <Navigate to={`/${targetLocale}/`} replace />;
}

// Localized app wrapper
interface LocalizedAppProps {
  locale: string;
}

function LocalizedApp({ locale }: LocalizedAppProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
      localStorage.setItem('user-locale', locale);
    }
    document.documentElement.lang = locale;
  }, [locale, i18n]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/arti" element={<ArtiPage />} />
      <Route path="/en/*" element={<LocalizedApp locale="en" />} />
      <Route path="/pl/*" element={<LocalizedApp locale="pl" />} />
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
```

**2.3. Update package.json (Website)**

Remove unnecessary dependencies:

```json
{
  "name": "artificium-informatica-website",
  "version": "1.0.0",
  "description": "Company marketing website for Artificium Informatica",
  "dependencies": {
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-router-dom": "^7.9.4",
    "react-icons": "^5.5.0",
    "i18next": "^25.6.0",
    "react-i18next": "^16.1.0",
    "i18next-browser-languagedetector": "^8.2.0"
  }
}
```

**2.4. Update vite.config.ts (Website)**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Single build output - no widget
  }
})
```

**2.5. Update netlify.toml (Website)**

Simplified config (no functions, no widget routes):

```toml
[build]
  command = "npm run build:seo"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

# Static pages security headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

# SEO-optimized redirects (same as before)
[[redirects]]
  from = "/en/"
  to = "/_seo/en/index.html"
  status = 200
  conditions = {User-Agent = ["bot", "crawler", "spider"]}

# ... (keep all SEO redirects)

# SPA fallback
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**2.6. Create New Documentation**

- New minimal `README.md` for website
- New `REQUIREMENTS.md` (static pages only)
- New `DESIGN.md` (website architecture)
- Keep `SEO.md` and `MARKETING.md`

### Phase 3: Widget Repository Setup (3-4 hours)

**3.1. Remove Website Code**

```powershell
cd ..\ai-chatbot-widget

# Remove static pages
Remove-Item -Recurse -Force src\pages\AboutPage.*
Remove-Item -Recurse -Force src\pages\ServicesPage.*
Remove-Item -Recurse -Force src\pages\ProductsPage.*
Remove-Item -Recurse -Force src\pages\PricingPage.*
Remove-Item -Recurse -Force src\pages\ContactPage.*
Remove-Item -Recurse -Force src\pages\LandingPage.*
Remove-Item -Recurse -Force src\pages\ArtiPage.*
Remove-Item src\pages\PageLayout.tsx

# Remove navigation components
Remove-Item -Recurse -Force src\components\Header.*
Remove-Item src\components\Footer.tsx
Remove-Item src\components\FooterStatic.tsx
Remove-Item -Recurse -Force src\components\NavigationMenu.*
Remove-Item -Recurse -Force src\components\DesktopNavigation.*
Remove-Item -Recurse -Force src\components\HamburgerButton.*
Remove-Item -Recurse -Force src\components\SocialBar.*
Remove-Item -Recurse -Force src\components\LanguageSwitcher.*
Remove-Item -Recurse -Force src\components\CTAButton.*

# Remove SEO service
Remove-Item src\services\seoService.ts
Remove-Item src\services\socialConfigService.ts

# Remove SEO tools
Remove-Item tools\generate-seo-with-content.cjs
Remove-Item tools\copy-seo-files.cjs
Remove-Item tools\verify-seo-files.cjs

# Remove website docs
Remove-Item docs\SEO.md
Remove-Item docs\MARKETING.md

# Remove website assets
Remove-Item public\founder_photo.jpg
Remove-Item public\google_ml_certificate.png
Remove-Item public\expinit_small.png
Remove-Item public\AI_logo_blue.svg
Remove-Item public\og_image.jpg
Remove-Item public\robots.txt
Remove-Item public\sitemap.xml
Remove-Item public\llms.txt
```

**3.2. Update App.tsx (Widget)**

```tsx
// src/App.tsx (widget-only version)
import { Routes, Route } from 'react-router-dom';
import WidgetLayout from './components/WidgetLayout';
import './App.css';

function App() {
  return (
    <Routes>
      {/* Widget route: iframe content for embeddable widget */}
      <Route path="/widget" element={<WidgetLayout />} />
      
      {/* Fallback: redirect to widget */}
      <Route path="*" element={<WidgetLayout />} />
    </Routes>
  );
}

export default App;
```

**3.3. Update package.json (Widget)**

Keep all dependencies:

```json
{
  "name": "ai-chatbot-widget",
  "version": "1.0.0",
  "description": "Embeddable AI chatbot widget for customer websites",
  "scripts": {
    "dev": "vite",
    "dev:netlify": "netlify dev",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "functions:serve": "netlify functions:serve"
  }
}
```

**3.4. Update vite.config.ts (Widget)**

Keep widget + launcher build:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        widget: resolve(__dirname, 'src/widget.ts')
      },
      output: {
        entryFileNames: (chunkInfo) => {
          return chunkInfo.name === 'widget' ? 'widget.js' : 'assets/[name]-[hash].js'
        }
      }
    }
  }
})
```

**3.5. Update netlify.toml (Widget)**

Widget-specific config:

```toml
[build]
  command = "npm run build"
  functions = "netlify/functions"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

# Widget route - allow cross-origin embedding
[[headers]]
  for = "/widget*"
  [headers.values]
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

# API routes
[[headers]]
  for = "/api/*"
  [headers.values]
    Access-Control-Allow-Origin = "*"
    Access-Control-Allow-Headers = "Content-Type"
    Access-Control-Allow-Methods = "GET, POST, OPTIONS"

# SPA fallback
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[functions]
  node_bundler = "esbuild"
  included_files = ["netlify/functions/data/*.md"]
```

**3.6. Create New Documentation**

- New `README.md` for widget (with integration guide)
- Update `REQUIREMENTS.md` (chat & widget only)
- Update `DESIGN.md` (widget architecture)
- Keep `WIDGET_DESIGN.md`, `CHAT_LANGUAGE_SUPPORT_DESIGN.md`, etc.

### Phase 4: Testing (2-3 hours)

**4.1. Test Website Locally**

```powershell
cd artificium-informatica-website
npm install
npm run dev
```

Verify:
- ✅ All static pages load correctly
- ✅ Navigation works (en/pl)
- ✅ SEO meta tags present
- ✅ No console errors
- ✅ Social bar works
- ✅ Language switcher works

**4.2. Test Widget Locally**

```powershell
cd ..\ai-chatbot-widget
npm install
npm run dev:netlify
```

Verify:
- ✅ Widget route (/widget) loads
- ✅ Chat interface works
- ✅ Messages send/receive
- ✅ Model selection works
- ✅ Backend functions respond
- ✅ RAG works (if enabled)
- ✅ Throttling works
- ✅ widget.js builds correctly

**4.3. Test Widget Integration**

Create test HTML file:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Widget Test</title>
</head>
<body>
  <h1>Test Page</h1>
  <p>Widget should appear in bottom-right corner.</p>
  
  <script src="http://localhost:8888/widget.js"></script>
</body>
</html>
```

Verify:
- ✅ Widget button appears
- ✅ Widget opens on click
- ✅ Chat works in iframe
- ✅ Cross-origin communication works

### Phase 5: Deployment (1-2 hours)

**5.1. Deploy Website to Netlify**

```powershell
cd artificium-informatica-website

# Initialize Netlify
netlify init

# Configure site
netlify sites:create --name artificium-informatica-website

# Set environment variables
netlify env:set VITE_COMPANY_NAME "Artificium Informatica"
netlify env:set VITE_DEFAULT_LANGUAGE "en"
# ... (set all website env vars)

# Deploy
netlify deploy --prod
```

**5.2. Deploy Widget to Netlify**

```powershell
cd ..\ai-chatbot-widget

# Initialize Netlify
netlify init

# Create demo widget site
netlify sites:create --name ai-chatbot-widget-demo

# Set environment variables
netlify env:set HUGGINGFACE_API_KEY "hf_..."
netlify env:set VITE_CHATBOT_NAME "Arti"
netlify env:set VITE_DEFAULT_LANGUAGE "en"
# ... (set all widget env vars)

# Deploy
netlify deploy --prod
```

**5.3. Test Production Deployments**

1. Visit website: `https://artificium-informatica-website.netlify.app`
2. Test widget: Add script tag to test page
3. Verify cross-origin embedding works

### Phase 6: Documentation & Handoff (1 hour)

**6.1. Update Documentation**

Both repos need:
- ✅ Clear README with purpose
- ✅ Setup instructions
- ✅ Environment variable documentation
- ✅ Deployment guide
- ✅ Architecture overview

**6.2. Create Customer Onboarding Guide**

For widget repo:
- Template `.env.customer` file
- Step-by-step deployment guide
- Integration code snippet
- Customization options
- Support contact info

---

## Deployment Strategy

### Website Deployment

**Single Production Site:**
- **URL:** `https://artificiuminformatica.pl`
- **Netlify Site:** `artificium-informatica-website`
- **Purpose:** Company marketing website
- **Updates:** As needed (marketing content)
- **Branch:** `main`

### Widget Deployment

**Per-Customer Pattern:**

```
Template Repository: ai-chatbot-widget (main)
├── Deploy 1: demo-widget.netlify.app (demo/testing)
├── Deploy 2: customer-abc-widget.netlify.app
├── Deploy 3: customer-xyz-widget.netlify.app
└── Deploy N: customer-nnn-widget.netlify.app
```

**Deployment Process:**

1. **Clone template repository**
   ```bash
   git clone https://github.com/krzysztofkucmierz/ai-chatbot-widget.git customer-abc-widget
   ```

2. **Customize for customer**
   - Update `.env` with customer-specific values
   - Customize branding (colors, logo, messages)
   - Set API keys

3. **Create Netlify site**
   ```bash
   netlify sites:create --name customer-abc-widget
   ```

4. **Set environment variables**
   ```bash
   netlify env:import .env
   ```

5. **Deploy**
   ```bash
   netlify deploy --prod
   ```

6. **Provide integration code to customer**
   ```html
   <script src="https://customer-abc-widget.netlify.app/widget.js"></script>
   ```

---

## Testing Strategy

### Website Testing

**Manual Testing:**
- [ ] All pages render correctly
- [ ] Navigation works (desktop + mobile)
- [ ] Language switcher works
- [ ] Social bar links work
- [ ] SEO meta tags present
- [ ] Responsive design works
- [ ] Forms work (if any)

**Automated Testing:**
- [ ] SEO validation (verify-seo-files.cjs)
- [ ] Link checker
- [ ] Lighthouse scores (Performance, SEO, Accessibility)

### Widget Testing

**Unit Testing:**
- [ ] Chat service API calls
- [ ] Model service configuration
- [ ] Storage service sessionStorage
- [ ] Message augmentation logic
- [ ] Throttler queue management

**Integration Testing:**
- [ ] Chat context + UI components
- [ ] Backend functions + providers
- [ ] RAG pipeline (if enabled)
- [ ] Widget launcher + iframe communication

**End-to-End Testing:**
- [ ] Widget embeds on external site
- [ ] Full conversation flow works
- [ ] Cross-origin communication secure
- [ ] Mobile responsiveness
- [ ] Different customer configurations

**Load Testing:**
- [ ] API throttling under load
- [ ] Multiple concurrent users
- [ ] Rate limiting enforcement

---

## Rollout Plan

### Timeline

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| **Phase 1: Preparation** | 1-2 hours | New repos created |
| **Phase 2: Website Setup** | 2-3 hours | Website repo cleaned & tested |
| **Phase 3: Widget Setup** | 3-4 hours | Widget repo cleaned & tested |
| **Phase 4: Testing** | 2-3 hours | Both repos validated |
| **Phase 5: Deployment** | 1-2 hours | Production deployments live |
| **Phase 6: Documentation** | 1 hour | Docs complete |
| **Total** | **10-15 hours** | Two production-ready repos |

### Rollout Steps

**Week 1: Preparation**
- Create new repositories
- Initial cleanup
- Set up basic structure

**Week 2: Migration**
- Complete website repository
- Complete widget repository
- Local testing

**Week 3: Deployment**
- Deploy website to production
- Deploy demo widget
- Create customer onboarding guide

**Week 4: Validation**
- Test all functionality
- Deploy first customer widget
- Monitor and iterate

### Success Criteria

**Website:**
- ✅ All static pages load < 2s
- ✅ Lighthouse score > 90
- ✅ SEO meta tags correct
- ✅ Mobile responsive
- ✅ No console errors

**Widget:**
- ✅ Chat responds < 3s
- ✅ Widget embeds on external sites
- ✅ Backend functions stable
- ✅ Cross-origin secure
- ✅ Customer can customize easily

### Risk Mitigation

**Risks:**
1. **Data Loss:** Accidentally delete important files
   - **Mitigation:** Clone original repo first, keep backup
   
2. **Broken Dependencies:** Missing imports after split
   - **Mitigation:** Test thoroughly, use TypeScript to catch errors
   
3. **Environment Variables:** Wrong vars in wrong repo
   - **Mitigation:** Document clearly, create .env.example files
   
4. **Deployment Issues:** Production bugs
   - **Mitigation:** Deploy to staging first, test extensively

---

## Post-Split Maintenance

### Website Maintenance

**Regular Updates:**
- Content updates (marketing copy)
- New pages/sections
- SEO optimization
- Performance improvements

**Infrequent Updates:**
- React/dependency updates
- Design refreshes

### Widget Maintenance

**Per-Customer:**
- Configuration changes
- Branding updates
- Feature toggles

**Global Updates:**
- Bug fixes (all customers)
- New features (optional per customer)
- Security patches
- LLM provider updates

### Shared Updates

**When both need changes:**
- React version updates
- Vite configuration
- TypeScript updates
- Netlify configuration

**Process:**
1. Update widget repo first (more critical)
2. Test thoroughly
3. Apply same changes to website
4. Deploy website
5. Gradually roll out to customer widgets

---

## Appendix

### A. Key Decisions Made

1. **Two separate repos** (not monorepo) → Easier customer onboarding
2. **Widget gets all backend** → Website stays lightweight
3. **Independent versioning** → Each evolves at own pace
4. **Per-customer widget deployments** → Complete isolation
5. **No code sharing** → Simpler, no NPM packages needed

### B. Alternative Approaches Considered

**Monorepo with workspaces:**
- **Pros:** Shared code easier
- **Cons:** More complex setup, customer onboarding harder
- **Decision:** Rejected - too complex

**Shared NPM package:**
- **Pros:** DRY principle
- **Cons:** Extra maintenance, versioning complexity
- **Decision:** Rejected - not worth it for minimal overlap

**Single repo with build flags:**
- **Pros:** One codebase
- **Cons:** Hard to maintain, confusing customer deployments
- **Decision:** Rejected - defeats purpose of split

### C. Future Enhancements

**Website:**
- [ ] Blog/news section
- [ ] Case studies
- [ ] Customer testimonials
- [ ] Multi-language support (beyond en/pl)

**Widget:**
- [ ] Analytics dashboard
- [ ] A/B testing framework
- [ ] Advanced customization UI
- [ ] Conversation export
- [ ] Anthropic provider implementation

### D. Contact & Support

**For Questions:**
- Technical: krzysztof.kucmierz@example.com
- Documentation: See individual repo READMEs

---

**Document Version:** 1.0  
**Created:** November 10, 2025  
**Status:** Ready for Implementation  
**Next Action:** Review and approve plan, then begin Phase 1
