# Chat Widget Design - Embeddable Integration

## Executive Summary

This document outlines the architecture and implementation strategy for converting the existing AI-powered Virtual Assistant chat application into an embeddable widget that can be integrated into any external website. Each customer receives a separate Netlify deployment with isolated backend, API keys, and configuration.

---

## Table of Contents

1. [Overview](#overview)
2. [Widget Integration Methods - Analysis](#widget-integration-methods---analysis)
3. [Recommended Approach](#recommended-approach)
4. [Technical Architecture](#technical-architecture)
5. [Implementation Plan](#implementation-plan)
6. [Deployment Strategy](#deployment-strategy)
7. [Integration Guide for Customers](#integration-guide-for-customers)
8. [Configuration & Customization](#configuration--customization)
9. [Security Considerations](#security-considerations)
10. [Migration Path](#migration-path)

---

## Overview

### Current State
- Full-page React SPA with routing
- Multilingual support (en/pl)
- Static pages + chat functionality
- Netlify Functions backend
- Multi-provider LLM integration

### Target State
- Embeddable widget that can be added to any website
- Separate Netlify instance per customer
- Isolated API keys, logging, and throttling
- Minimal integration effort for customers
- Basic styling and backend configuration
- **Single language per deployment** (configured via environment variable)

### Use Cases
1. **Standalone Chatbot** (existing): Full-page application at root or custom route
2. **Company Website Page** (existing): Chat as one section within multi-page site
3. **Embeddable Widget** (new): Floating widget on any external website
4. **Hybrid** (both): Same deployment serves full app + embeddable widget

### Backward Compatibility
**✅ All existing use cases fully supported** - Widget functionality is added via new `/widget` route without modifying existing routes or components. Current deployments continue working unchanged.

### Language Configuration
**Initial Implementation (MVP):**
- Each widget deployment uses a **single fixed language** configured via `VITE_DEFAULT_LANGUAGE` environment variable
- No language selector UI in widget (keeps interface minimal)
- Language determined at deployment time based on customer's market
- Examples: Polish customer → `VITE_DEFAULT_LANGUAGE=pl`, Spanish customer → `VITE_DEFAULT_LANGUAGE=es`

**Future Enhancement (Post-MVP):**
- Multi-language support with user-selectable language switcher
- Browser language auto-detection
- Per-page language configuration via widget initialization script
- These features can be implemented later when needed without breaking existing deployments

---

## Widget Integration Methods - Analysis

### Method 1: IFrame Embed (Recommended ⭐)

**How it works:**
The widget is loaded in an iframe pointing to your Netlify-hosted chat application. The customer adds a simple HTML snippet to their page.

**Pros:**
- ✅ **Complete Isolation**: CSS/JS won't conflict with customer's site
- ✅ **Easy Integration**: Single `<script>` tag or iframe code
- ✅ **Security**: Runs in sandbox, prevents XSS attacks
- ✅ **Independent Updates**: Update widget without customer intervention
- ✅ **Browser Compatibility**: Works everywhere
- ✅ **Maintains Full Functionality**: All React features work as-is
- ✅ **Session Persistence**: SessionStorage works within iframe
- ✅ **No Build Changes**: Can reuse existing app with minimal modifications

**Cons:**
- ⚠️ Cross-origin communication needed (postMessage API)
- ⚠️ Slight performance overhead (minimal)
- ⚠️ Height management requires JavaScript
- ⚠️ Some browsers block 3rd-party cookies in iframes (workaround: use sessionStorage only)

**Technical Details:**
```html
<!-- Customer adds this single line to their page -->
<script src="https://customer-widget.netlify.app/widget.js"></script>
```

The `widget.js` script:
- Creates a floating button/icon
- On click, opens an iframe containing the chat app
- Handles positioning, resizing, and responsive behavior
- Communicates via `postMessage` for events

**Cross-Origin Communication Explained:**
- Customer's website: `https://customer-website.com`
- Your widget: `https://customer-widget.netlify.app`
- These are different origins (domains)
- Browser security prevents direct access between them
- Solution: Use `window.postMessage()` API for secure communication
- Example: Widget can send "minimize" event to parent page

---

### Method 2: Web Component (Custom Element)

**How it works:**
Build a framework-agnostic Web Component that encapsulates the chat UI using Shadow DOM.

**Pros:**
- ✅ Native browser API (no framework dependency)
- ✅ Style encapsulation via Shadow DOM
- ✅ Simple integration: `<ai-chat-widget></ai-chat-widget>`
- ✅ No iframe overhead

**Cons:**
- ⚠️ **Major Refactoring Required**: Rewrite React app as Web Component
- ⚠️ React + Shadow DOM compatibility issues
- ⚠️ More complex build process
- ⚠️ Potential CSS conflicts still possible
- ⚠️ Harder to maintain two codebases
- ⚠️ Limited styling customization

**Verdict**: Too much effort for current requirements.

---

### Method 3: NPM Package (React Component)

**How it works:**
Package the chat as an importable React component published to NPM.

**Pros:**
- ✅ Full React features
- ✅ Easy for React developers
- ✅ Type safety (TypeScript)

**Cons:**
- ⚠️ **Requires React**: Customer site must use React
- ⚠️ Dependency version conflicts possible
- ⚠️ Customer must rebuild their site to update
- ⚠️ CSS conflicts likely
- ⚠️ Not suitable for non-React sites
- ⚠️ Backend API still needs separate hosting

**Verdict**: Limits target audience, not suitable for "any website."

---

### Method 4: Direct JavaScript Bundle

**How it works:**
Build a standalone JavaScript bundle that mounts React to a div on customer's page.

**Pros:**
- ✅ No iframe
- ✅ Framework-agnostic integration

**Cons:**
- ⚠️ **CSS Conflicts**: Styles can interfere with customer's site
- ⚠️ **JS Conflicts**: Global variables, React version conflicts
- ⚠️ Large bundle size loaded on every page
- ⚠️ Difficult to namespace everything
- ⚠️ Complex build configuration
- ⚠️ Hard to debug customer-side issues

**Verdict**: High risk of conflicts, maintenance nightmare.

---

### Method 5: Hybrid Approach (IFrame + Web Component Wrapper)

**How it works:**
Combine iframe isolation with Web Component for cleaner API.

**Pros:**
- ✅ Best of both worlds
- ✅ Clean integration API
- ✅ Full isolation

**Cons:**
- ⚠️ Additional complexity
- ⚠️ Unnecessary for current needs

**Verdict**: Overkill for current requirements.

---

## Recommended Approach

### ⭐ **IFrame-Based Widget with Launcher Script**

**Why this is the best choice:**

1. **Minimal Code Changes**: Existing React app works as-is with minor modifications
2. **Complete Isolation**: No CSS/JS conflicts with customer sites
3. **Easy Integration**: Single script tag for customers
4. **Flexible Deployment**: Each customer gets separate Netlify instance
5. **Secure**: Iframe sandbox + CORS protection
6. **Maintainable**: Update widget without customer intervention
7. **Universal Compatibility**: Works on any website (WordPress, Shopify, custom HTML, etc.)
8. **Future-Proof**: Can add features without breaking customer integrations

---

## Technical Architecture

### Architecture Diagram

```
Customer Website (https://customer-site.com)
│
├── Customer HTML Page
│   └── <script src="https://customer-widget.netlify.app/widget.js"></script>
│
└── Widget Launcher (widget.js)
    ├── Creates floating chat button
    ├── Manages iframe lifecycle
    └── Handles positioning/sizing
    │
    └── IFrame (https://customer-widget.netlify.app/chat)
        │
        ├── React Chat App (existing codebase)
        │   ├── ChatArea
        │   ├── MessageInput
        │   ├── Header (simplified)
        │   └── Footer
        │
        └── Netlify Functions (backend)
            ├── chat.ts (LLM integration)
            ├── Rate limiting (isolated per customer)
            ├── API keys (customer-specific)
            └── Logging (customer-specific)
```

### Components

#### 1. Widget Launcher Script (`public/widget.js`)
- Lightweight vanilla JavaScript (~5-10KB)
- Creates floating button/icon
- Opens/closes iframe
- Handles positioning (bottom-right, customizable)
- Responsive design
- No dependencies

#### 2. Chat Widget Mode (new route: `/widget`)
- Simplified version of existing chat
- No header navigation/hamburger menu
- No static pages
- Compact header with minimize button
- Optimized for iframe display
- Transparent background option

#### 3. Existing Backend (unchanged)
- Same Netlify Functions
- Same LLM integration
- Customer-specific `.env` configuration

---

## Implementation Plan

### Phase 1: Create Widget Mode (2-4 hours)

**1.1. Add Widget Route**
```typescript
// src/App.tsx - Add new route
<Route path="/widget" element={<WidgetLayout />} />
```

**1.2. Create Widget Layout Component**
```typescript
// src/components/WidgetLayout.tsx
import ChatProvider from '../contexts/ChatContext';
import ModelSelectionProvider from '../contexts/ModelSelectionContext';
import ChatArea from './ChatArea';
import MessageInput from './MessageInput';
import WidgetHeader from './WidgetHeader';
import WidgetFooter from './WidgetFooter';

const WidgetLayout = () => (
  <ModelSelectionProvider>
    <ChatProvider>
      <div className="widget-container">
        <WidgetHeader />
        <ChatArea />
        <MessageInput />
        <WidgetFooter />
      </div>
    </ChatProvider>
  </ModelSelectionProvider>
);
```

**1.3. Create Widget-Specific Components**

```typescript
// src/components/WidgetHeader.tsx
// Compact header with:
// - Chatbot name
// - Minimize button
// Note: Language selector NOT included in initial implementation (single language per deployment)
```

```typescript
// src/components/WidgetFooter.tsx
// Compact footer:
// - "Powered by [Company]" link
// - No social bar (or optional minimal version)
```

**1.4. Add Widget Styling**
```css
/* src/styles/widget.css */
.widget-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: white;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.widget-header {
  padding: 12px 16px;
  background: #2c3e50;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.widget-minimize-btn {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
}
```

---

### Phase 2: Create Launcher Script (3-4 hours)

**2.1. Widget Launcher (`public/widget.js`)**

```javascript
/**
 * AI Chat Widget Launcher
 * Embeddable chat widget that loads in an iframe
 * Usage: <script src="https://your-domain.netlify.app/widget.js"></script>
 */


  
  /**
   * Create floating chat button
   * 
   * IMPLEMENTATION UPDATE: Card-style button with profile image
   * - 192px card (vs 60px circular button in original design)
   * - Profile image, name, subtitle, CTA button
   * - Configurable via buttonPhoto, buttonName, buttonSubtitle, buttonCta
   * - Always visible (doesn't hide when widget opens)
   * - Positioned bottom-right (32px from edges)
   */
 
  /**
   * Create widget container and iframe
   * Container positioned at same bottom-right corner as button (32px, 32px)
   */
 
  
  /**
   * Toggle widget visibility
   * Button remains always visible (design decision)
   */
 
  
  /**
   * Handle messages from iframe
   */
 
  
  /**
   * Responsive handling
   */
 

```

---

### Phase 3: Widget Communication (1-2 hours)

**3.1. Add postMessage listener in widget app**

```typescript
// src/hooks/useWidgetCommunication.ts
import { useEffect } from 'react';

export function useWidgetCommunication() {
  useEffect(() => {
    // Notify parent that widget is ready
    if (window.parent !== window) {
      window.parent.postMessage({
        type: 'widget-ready'
      }, '*');
    }
    
    // Listen for messages from parent
    const handleMessage = (event: MessageEvent) => {
      const { type, data } = event.data;
      
      switch (type) {
        case 'widget-state-change':
          // Handle widget state changes if needed
          console.log('Widget state:', data.isOpen);
          break;
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);
}
```

**3.2. Add minimize button handler**

```typescript
// src/components/WidgetHeader.tsx
const handleMinimize = () => {
  // Notify parent to close widget
  if (window.parent !== window) {
    window.parent.postMessage({
      type: 'widget-minimize'
    }, '*');
  }
};
```

---

### Phase 4: Environment Variables (1 hour)

**4.1. Add Widget-Specific Variables**

```bash
# .env.local.example - Add these:

# Widget Configuration
VITE_WIDGET_MODE=true                    # Enable widget-specific features
VITE_WIDGET_BUTTON_COLOR=#2c3e50        # Button color (legacy - card uses white bg)
VITE_WIDGET_BUTTON_TEXT=💬              # Button icon/text (legacy - card uses custom layout)
VITE_WIDGET_POSITION=bottom-right       # Position on page
VITE_WIDGET_WIDTH=400                   # Width in pixels
VITE_WIDGET_HEIGHT=600                  # Height in pixels

# Card-Style Button Configuration (current implementation)
VITE_WIDGET_BUTTON_PHOTO=Arti_icon.png         # Profile image filename (file in public/ folder)
VITE_WIDGET_BUTTON_NAME="Ask Arti"             # Display name
VITE_WIDGET_BUTTON_SUBTITLE="Ask our AI virtual assistant about us, our products and services!"
VITE_WIDGET_BUTTON_CTA="Ask Arti"              # CTA button text

# Simplify for widget
VITE_ENABLE_STATIC_PAGES=false          # Disable static pages in widget
VITE_ENABLE_NAVIGATION_MENU=false       # Disable nav menu in widget
```

---

### Phase 5: Build Configuration (1 hour)

**5.1. Update Vite Config for Widget Build**

✅ **IMPLEMENTED** - Widget launcher is now built from `src/widget.ts` with environment variable injection.

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        widget: resolve(__dirname, 'src/widget.ts')  // Build widget from TypeScript source
      },
      output: {
        entryFileNames: (chunkInfo) => {
          // Output widget.js to root of dist/ instead of assets/
          return chunkInfo.name === 'widget' ? 'widget.js' : 'assets/[name]-[hash].js'
        }
      }
    }
  }
})
```

**Key Changes:**
- Widget launcher moved from `public/widget.js` (static) to `src/widget.ts` (built by Vite)
- Environment variables with `VITE_` prefix are now injected at build time via `import.meta.env`
- Widget defaults (photo, name, subtitle, CTA) configured in `.env.local`
- Built widget.js output to `dist/widget.js` for deployment
- Maintains backward compatibility with `window.AIChatWidgetConfig` for customer overrides

---

### Phase 6: Testing & Documentation (2-3 hours)

**6.1. Create Test HTML Page**

```html
<!-- test-widget.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Widget Integration Test</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 50px auto;
      padding: 20px;
      line-height: 1.6;
    }
    h1 { color: #333; }
    p { margin-bottom: 1em; }
  </style>
</head>
<body>
  <h1>Test Page for AI Chat Widget</h1>
  <p>This is a sample webpage to test the embedded chat widget.</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
  
  <!-- Widget Integration - SINGLE LINE -->
  <script src="http://localhost:8888/widget.js"></script>
  
  <!-- Optional: Custom Configuration -->
  <script>
    window.AIChatWidgetConfig = {
      position: 'bottom-right',
      buttonColor: '#2c3e50',
      startOpen: false,
    };
  </script>
</body>
</html>
```

---

## Deployment Strategy

### Per-Customer Deployment Workflow

```
1. Fork/Clone Repository
   ├── Create new GitHub repository: ai-chatbot-customer-xyz
   └── Clone from main repository

2. Configure for Customer
   ├── Update .env variables
   │   ├── API keys (customer-specific)
   │   ├── Branding (chatbot name, colors)
   │   ├── LLM models (customer's preferred models)
   │   └── Rate limiting (customer tier)
   └── Update branding assets (logo, colors)

3. Deploy to Netlify
   ├── Create new Netlify site
   ├── Connect to GitHub repository
   ├── Configure environment variables
   ├── Set custom domain: customer-widget.netlify.app
   └── Deploy

4. Provide Integration Code to Customer
   └── <script src="https://customer-widget.netlify.app/widget.js"></script>
```

### Deployment Checklist

**For Each Customer Instance:**

- [ ] Create GitHub repository (fork or new)
- [ ] Configure `.env` variables:
  - [ ] `HUGGINGFACE_API_KEY` or `OPENAI_API_KEY`
  - [ ] `VITE_CHATBOT_NAME` (customer's preferred name)
  - [ ] `MAX_USER_MESSAGES` (conversation limit)
  - [ ] `THROTTLING_INTERVAL` (rate limit based on tier)
  - [ ] `VITE_WIDGET_BUTTON_COLOR` (match customer's brand)
  - [ ] `VITE_DEFAULT_LANGUAGE` (en, pl, es, fr, de, it, pt - single language per deployment)
- [ ] Update branding:
  - [ ] Logo (if custom logo needed)
  - [ ] Colors in CSS variables
  - [ ] Welcome/end messages in appropriate language files
- [ ] Create Netlify site
- [ ] Set custom domain (optional)
- [ ] Deploy and test
- [ ] Provide integration snippet to customer
- [ ] Document customer-specific configuration

---

## Integration Guide for Customers

### How the Widget Works - Simple Explanation

**For Non-Technical Customers:**

> Your AI chat widget is like a small window that "pops up" on your website. Here's how it works:
>
> 1. **Separate Hosting**: Your chat widget runs on our servers (Netlify), not on your website's server
> 2. **IFrame Technology**: We use something called an "iframe" - think of it as a secure window that shows our chat inside your webpage
> 3. **Cross-Origin**: Your website (`https://your-site.com`) and the widget (`https://your-widget.netlify.app`) are on different domains
> 4. **Communication**: They talk to each other using a secure browser feature called `postMessage`
> 5. **Security**: The iframe is isolated - it can't access or interfere with your website's content
> 6. **Updates**: When we update the widget, changes appear automatically (you don't need to change anything)

**Visual Analogy:**
```
┌─────────────────────────────────────────┐
│  Your Website (your-site.com)          │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │ Your Header                     │  │
│  └─────────────────────────────────┘  │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │ Your Content                    │  │
│  │                                 │  │
│  │  This is your website content   │  │
│  └─────────────────────────────────┘  │
│                                         │
│  ┌─────────────┐  ← Chat Button        │
│  │     💬      │                        │
│  └─────────────┘                        │
│         │                               │
│         └─ Opens → ┌────────────────┐  │
│                    │ Chat Widget    │  │
│                    │ (IFrame from   │  │
│                    │  our server)   │  │
│                    └────────────────┘  │
└─────────────────────────────────────────┘
```

### Basic Integration (Copy-Paste)

**Step 1**: Add this single line before the closing `</body>` tag:

```html
<script src="https://your-widget.netlify.app/widget.js"></script>
```

**That's it!** The widget will appear as a floating button in the bottom-right corner.

---

### Advanced Integration (Optional Customization)

**Step 2** (Optional): Customize appearance:

```html
<script>
  // Configure BEFORE loading widget.js
  window.AIChatWidgetConfig = {
    position: 'bottom-right',     // Options: bottom-right, bottom-left, top-right, top-left
    buttonColor: '#2c3e50',       // Hex color for button
    buttonText: '💬',             // Button icon (emoji or text)
    width: 400,                   // Widget width in pixels
    height: 600,                  // Widget height in pixels
    startOpen: false,             // Open automatically on page load
  };
</script>
<script src="https://your-widget.netlify.app/widget.js"></script>
```

---

### Platform-Specific Integration

#### WordPress
1. Go to **Appearance** → **Theme Editor**
2. Edit `footer.php`
3. Add script before `</body>`
4. Save changes

Or use a plugin like "Insert Headers and Footers"

#### Shopify
1. Go to **Online Store** → **Themes**
2. Click **Actions** → **Edit Code**
3. Edit `theme.liquid`
4. Add script before `</body>`
5. Save

#### Wix
1. Go to **Settings** → **Custom Code**
2. Click **Add Custom Code**
3. Paste script
4. Set to load in **Body - End**
5. Apply to **All Pages**

#### Squarespace
1. Go to **Settings** → **Advanced** → **Code Injection**
2. Paste script in **Footer**
3. Save

#### Custom HTML Sites
1. Open your HTML file
2. Add script before `</body>`
3. Upload to your server

---

### JavaScript API (Programmatic Control)

After the widget loads, you can control it via JavaScript:

```javascript
// Open widget
window.AIChatWidget.open();

// Close widget
window.AIChatWidget.close();

// Toggle widget
window.AIChatWidget.toggle();

// Check if widget is open
if (window.AIChatWidget.isOpen()) {
  console.log('Widget is currently open');
}
```

**Example Use Cases:**

```javascript
// Open widget when user clicks a custom button
document.getElementById('my-help-button').addEventListener('click', () => {
  window.AIChatWidget.open();
});

// Open widget after 10 seconds
setTimeout(() => {
  window.AIChatWidget.open();
}, 10000);

// Open widget when user scrolls to bottom
window.addEventListener('scroll', () => {
  if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
    window.AIChatWidget.open();
  }
});
```

---

## Configuration & Customization

### Environment Variables (Per Customer)

Each customer deployment has its own `.env` file:

```bash
# LLM Configuration (Customer-Specific API Keys)
HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxx
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
VITE_DEFAULT_MODEL=openai:gpt-4o-mini

# Branding
VITE_CHATBOT_NAME="Customer Support Bot"
VITE_WIDGET_BUTTON_COLOR=#0066cc
VITE_WIDGET_BUTTON_TEXT=💬

# Language Configuration (Single language per deployment)
VITE_DEFAULT_LANGUAGE=en  # Options: en, pl, es, fr, de, it, pt
# Note: Language selector UI not included in initial implementation
# Future: Can add VITE_SHOW_LANGUAGE_SELECTOR=true for multi-language support

# Behavior
MAX_USER_MESSAGES=10
THROTTLING_INTERVAL=2000
THROTTLING_QUEUE_LENGTH=5
OUTPUT_TOKENS_LIMIT=500

# Features
ENABLE_RAG=true
CUSTOM_SYSTEM_PROMPT=true
VITE_SHOW_LLM_SELECTION=false

# Widget-Specific
VITE_WIDGET_MODE=true
VITE_WIDGET_POSITION=bottom-right
VITE_WIDGET_WIDTH=400
VITE_WIDGET_HEIGHT=600
```

### Styling Customization

**CSS Variables** (easy for you to customize per customer):

```css
/* src/styles/widget.css - Customer-specific */
:root {
  --widget-primary-color: #2c3e50;
  --widget-secondary-color: #3498db;
  --widget-text-color: #333;
  --widget-bg-color: #ffffff;
  --widget-border-radius: 12px;
  --widget-shadow: 0 8px 32px rgba(0,0,0,0.12);
}
```

---

## Security Considerations

### 1. IFrame Sandboxing

```html
<iframe 
  sandbox="allow-scripts allow-same-origin allow-forms"
  allow="accelerometer; camera; microphone">
</iframe>
```

**What this does:**
- `allow-scripts`: Required for React to work
- `allow-same-origin`: Required for sessionStorage
- `allow-forms`: Required for message input
- Blocks: downloads, popups, top navigation, modal dialogs

### 2. Content Security Policy (CSP)

Add to Netlify headers:

```toml
# netlify.toml
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "frame-ancestors 'self' https://*.customer-domain.com"
    X-Frame-Options = "ALLOW-FROM https://customer-domain.com"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
```

### 3. postMessage Origin Validation

```javascript
// Always verify message origin
window.addEventListener('message', (event) => {
  // Only accept messages from trusted origin
  if (event.origin !== 'https://your-widget.netlify.app') {
    return; // Ignore untrusted messages
  }
  // Process message...
});
```

### 4. API Key Protection

- ✅ API keys stored in Netlify environment (never in frontend code)
- ✅ All LLM calls go through Netlify Functions
- ✅ Rate limiting per customer instance
- ✅ No customer can access another customer's API keys

### 5. CORS Configuration

```typescript
// netlify/functions/chat.ts
export async function handler(event: HandlerEvent) {
  return {
    statusCode: 200,
    headers: {
      'Access-Control-Allow-Origin': '*', // Or specific customer domain
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    },
    body: JSON.stringify(response),
  };
}
```

---

## Migration Path

### Existing App → Widget Conversion

**What Changes:**
1. ✅ Add `/widget` route (existing routes unchanged)
2. ✅ Add `WidgetLayout` component (existing components unchanged)
3. ✅ Add `widget.js` launcher script (new file)
4. ✅ Add widget-specific CSS (new file)
5. ✅ Add environment variables (backward compatible)

**What Stays the Same:**
- ✅ All existing components, contexts, services, and Netlify Functions
- ✅ Existing routes and pages
- ✅ Build process and deployment

**No Breaking Changes:**
- Full-page app continues working at any configured route
- Static pages remain accessible
- Current deployments unaffected

### Deployment Flexibility

| Deployment Type | Configuration | Use Case |
|----------------|---------------|----------|
| **Full App Only** | `VITE_WIDGET_MODE=false` | Company website with multiple pages |
| **Widget Only** | `VITE_WIDGET_MODE=true`, disable static pages | Embeddable on external sites |
| **Hybrid (Both)** | Enable both modes | Full app + embeddable widget from same deployment |

**Option 1: Single Deployment (Both Modes)**
- Full app at: `https://your-app.netlify.app/`
- Widget at: `https://your-app.netlify.app/widget`
- Launcher: `https://your-app.netlify.app/widget.js`

**Option 2: Separate Deployments (Recommended)**
- Full app: `https://your-app.netlify.app/`
- Widget: `https://customer-widget.netlify.app/widget`
- Better for customer isolation

---

## Implementation Status

| Phase | Task | Status | Notes |
|-------|------|--------|-------|
| 1 | Widget route & layout | ✅ Complete | Route `/widget`, WidgetLayout, WidgetHeader, WidgetFooter, widget.css |
| 2 | Launcher script | ✅ Complete | Card-style button with profile image, configurable via `buttonPhoto`, `buttonName`, `buttonSubtitle`, `buttonCta` |
| 3 | postMessage communication | ✅ Complete | useWidgetCommunication hook, minimize from widget works |
| 4 | Environment variables | ✅ Complete | Added VITE_COMPANY_NAME, VITE_COMPANY_WEBSITE, widget config vars |
| 5 | Build configuration | ⏭️ Skipped | Not needed for current setup |
| 6 | Testing & documentation | ✅ Complete | test-widget.html, WIDGET_TESTING.md, test from Live Server |

**Key Changes from Original Design:**
- Widget button styled as card with profile image (not simple emoji button)
- Removed iframe sandbox attribute for development compatibility
- X-Frame-Options removed for `/widget*` route in netlify.toml
- Button hides when widget opens (instead of changing content)
- Testing requires different origin (Live Server) due to Netlify Dev limitations

---

## Benefits Summary

### For You (Developer/Provider)
- ✅ Minimal code changes to existing app
- ✅ Easy to maintain (single codebase)
- ✅ Each customer fully isolated
- ✅ Update widget without customer action
- ✅ Complete control over backend
- ✅ Easy deployment workflow

### For Customers (Integrators)
- ✅ Single line of code to integrate
- ✅ Works on any website platform
- ✅ No technical expertise required
- ✅ Automatic updates
- ✅ No performance impact on their site
- ✅ Secure and isolated

### Technical Advantages
- ✅ No CSS/JS conflicts
- ✅ Framework-agnostic (works everywhere)
- ✅ Responsive (desktop + mobile)
- ✅ SEO-friendly (customer's page not affected)
- ✅ Browser compatible (all modern browsers)
- ✅ Security (iframe sandbox + CORS)

---

## Next Steps

### Immediate Actions

1. **Review this document** and confirm approach
2. **Set up development environment** for testing
3. **Implement Phase 1** (Widget route and layout)
4. **Test locally** with `netlify dev`
5. **Create test HTML page** to verify integration
6. **Implement remaining phases** iteratively
7. **Deploy test instance** to Netlify
8. **Test on real customer website** (or staging)
9. **Document customer-specific** deployment process
10. **Create customer onboarding** materials

### Future Enhancements (Post-MVP)

- **Analytics Dashboard**: Track usage per customer deployment
- **Customization UI**: Web interface for non-technical customization
- **Multi-language Support**: 
  - Add language selector UI in widget
  - Browser language auto-detection
  - Per-page language override via widget config
  - Support for serving multiple languages from single deployment
- **Themes**: Pre-built color schemes for customers
- **Advanced Positioning**: More layout options
- **Mobile Optimization**: Dedicated mobile UX
- **Conversation Export**: Let users download chat history
- **Feedback System**: Built-in rating/feedback mechanism
- **A/B Testing**: Test different configurations per customer

---

## FAQ

### Q: Can customers style the widget to match their brand?
**A:** Yes! You configure this via environment variables when deploying their instance:
- Button color, text, position
- Chat header colors
- Font family
- Width/height

### Q: What if customer's website uses React 17 and widget uses React 19?
**A:** No conflict! IFrame isolation means the widget's React version is completely separate from the customer's site. They can use any framework (or none at all).

### Q: How do updates work?
**A:** When you push changes to GitHub and Netlify rebuilds, the widget automatically updates for all customers using that deployment. No action needed from customer.

### Q: What about mobile responsiveness?
**A:** The launcher script detects mobile devices and automatically switches to full-screen mode (no floating window). See `handleResize()` function in Phase 2.

### Q: Can widget access customer's website data?
**A:** No. IFrame provides complete isolation. Widget cannot read cookies, local storage, or DOM from customer's site. This is enforced by browser security.

### Q: What if customer has strict CSP (Content Security Policy)?
**A:** They need to add your Netlify domain to their CSP `frame-src` directive:
```
Content-Security-Policy: frame-src https://customer-widget.netlify.app
```
This is standard for any iframe integration.

### Q: How much bandwidth does the widget use?
**A:** Initial load: ~200-300KB (React bundle + assets). After first load, browser caches everything. Ongoing: Only API calls to your Netlify Functions (minimal).

### Q: Can multiple widgets exist on same page?
**A:** Currently no, but can be added. Would require unique IDs per instance. Not in MVP scope.

### Q: What about GDPR compliance?
**A:** Each customer deployment is isolated. Session data stored in sessionStorage (client-side only). No cross-customer data sharing. You should add a privacy policy link in widget footer and allow customers to configure cookie consent.

### Q: Can customer track conversions/analytics?
**A:** Yes! They can listen to widget events via postMessage:
```javascript
window.addEventListener('message', (event) => {
  if (event.data.type === 'widget-conversation-ended') {
    // Track in Google Analytics, etc.
    gtag('event', 'chat_completed');
  }
});
```
You'd need to add these events in Phase 3.

---

## Conclusion

The **IFrame-based widget with launcher script** is the optimal solution for your requirements:

- ✅ Minimal development effort (~10-14 hours)
- ✅ Complete isolation per customer
- ✅ Universal compatibility (any website)
- ✅ Easy customer integration (single script tag)
- ✅ Secure and maintainable
- ✅ Preserves existing application functionality
- ✅ Supports your deployment model (separate Netlify per customer)

This approach provides the best balance of simplicity, security, and functionality while requiring minimal changes to your existing codebase.

---

**Document Version:** 1.0  
**Last Updated:** October 27, 2025  
**Status:** Design Document - Ready for Implementation  
**Next Action:** Review and approve approach, then begin Phase 1 implementation

---

## Known Issues (October 27, 2025)

### Critical Issues

(None)

### High Priority Issues

(None)

### Medium Priority Issues

3. **Mobile Responsiveness Gap - DESIGN DECISION, NOT A BUG**
   - **Issue**: Button card (192px fixed width) may be too large on very small mobile screens
   - **Impact**: Button may overlap content or extend off-screen
   - **Location**: `public/widget.js` line 68

4. **Z-Index Not Applied to Button**
   - **Issue**: Container uses `config.zIndex` but button has fixed z-index in cssText
   - **Impact**: Button may appear behind container if zIndex config changed
   - **Location**: `public/widget.js` line 73 (fixed), line 207 (configurable)

### Low Priority Issues

5. **Console Logging in Production**
    - **Issue**: Multiple `console.log` statements will run in production
    - **Impact**: Minor performance impact, exposes internal state
    - **Location**: `public/widget.js` lines 220, 228, 232, 309

### Testing Limitations

6. **Development Testing Constraint**
    - **Issue**: Widget requires different origin for testing (e.g. Live Server port 5500) vs Netlify Dev (port 8888)
    - **Impact**: Extra setup required for developers, can't test directly from Netlify Dev
    - **Location**: Documented in test-widget.html, caused by CORS/same-origin policies

### Design Deviations from Documentation

7. **Sandbox Attribute Removed**
    - **Issue**: Design doc specifies iframe sandbox attributes but implementation removed them
    - **Impact**: Reduced security isolation (noted in code comment as "for development")
    - **Location**: `public/widget.js` comment at line 234

---

**Issues Summary**: 5 total (0 critical, 0 high, 2 medium, 3 low)  
**Last Reviewed**: October 27, 2025

### Recently Fixed Issues

**✅ Environment Variable Configuration** (Fixed: December 30, 2024)
   - **Was**: 
     - Widget launcher in `public/widget.js` was static JavaScript (not processed by Vite)
     - Environment variables `VITE_WIDGET_BUTTON_*` defined in `.env.local` but not used
     - Hardcoded default values in widget.js: 'Arti_icon.png', 'Ask Arti', etc.
     - No way to configure widget appearance via environment variables
   - **Fix**: 
     - Moved widget launcher from `public/widget.js` to `src/widget.ts` (TypeScript source)
     - Updated `vite.config.ts` to build widget.ts as separate entry point → `dist/widget.js`
     - Environment variables now injected at build time via `import.meta.env`
     - Widget configuration from `.env.local`: VITE_WIDGET_BUTTON_PHOTO, VITE_WIDGET_BUTTON_NAME, VITE_WIDGET_BUTTON_SUBTITLE, VITE_WIDGET_BUTTON_CTA
     - Maintains backward compatibility with `window.AIChatWidgetConfig` for customer overrides
   - **Impact**: 
     - Widget button appearance (photo, name, subtitle, CTA) now configurable via environment variables
     - Consistent configuration pattern across entire application (all use VITE_ prefix)
     - Easier deployment customization without code changes
     - Type-safe widget implementation with TypeScript
   - **Files Changed**: 
     - Created `src/widget.ts` (new TypeScript source)
     - Updated `vite.config.ts` (added widget entry point, custom output path)
     - Removed `public/widget.js` (obsolete static file)
     - Updated `.github/copilot-instructions.md` (documented widget build process)

**✅ Accessibility - Redundant Click Handlers** (Fixed: October 27, 2025)
   - **Was**: Multiple click handlers creating confusing interaction patterns:
     - Button card had click handler
     - CTA button inside card had separate click handler with `stopPropagation()`
     - Card also had keyboard handler
   - **Fix**: Simplified to single interaction model:
     - Removed all click handlers from CTA button
     - CTA button now purely visual (`pointer-events: none`)
     - Only card handles clicks (mouse and keyboard)
   - **Impact**: Clear single interaction point for screen readers and keyboard users, improved WCAG compliance
   - **Files Changed**: `public/widget.js` (CTA button click handlers removed)

**✅ X-Frame-Options Configuration** (Fixed: October 27, 2025)
   - **Was**: `X-Frame-Options: SAMEORIGIN` header set for `/widget*` route, preventing cross-origin embedding
   - **Fix**: Removed `X-Frame-Options` header entirely for widget route
   - **Details**:
     - Widget can now be embedded on any external customer website
     - Other security headers maintained (X-XSS-Protection, X-Content-Type-Options, Referrer-Policy)
     - Other routes still protected with appropriate X-Frame-Options settings
   - **Impact**: Widget is now truly embeddable across domains - core functionality requirement met
   - **Files Changed**: `netlify.toml` (removed X-Frame-Options from /widget* headers)

**✅ Duplicate Style Definitions & Obsolete Comment** (Fixed: October 27, 2025)
   - **Was**: 
     - Button styling applied twice - once in initial cssText and again after CTA button (19 redundant style lines)
     - Obsolete comment referenced "Positioning fix for absolute close button" but close button was removed
   - **Fix**: 
     - Removed all duplicate style assignments after CTA button creation
     - Removed obsolete comment
     - All button styling now defined once in initial cssText block
   - **Impact**: Cleaner code, easier to maintain, eliminates confusion about button positioning
   - **Files Changed**: `public/widget.js` (removed lines 220-237)

**✅ Image Path Resolution & Error Handling** (Fixed: October 27, 2025)
   - **Was**: 
     - Script tag selector used `querySelector('script[src*="widget.js"]')` which could match wrong scripts
     - No error handling for failed image loads (broken image icon would show)
   - **Fix**: 
     - Improved script tag detection with exact match logic (checks for `/widget.js` ending)
     - Added comprehensive `onerror` handler with graceful fallback
     - Fallback creates circular div with gradient background and first letter of name or emoji
   - **Impact**: Widget is much more robust - handles image failures elegantly, avoids script tag ambiguity
   - **Files Changed**: `public/widget.js` (image URL resolution, onerror handler)

**✅ Inconsistent State Management & No Visual State Indicator** (Fixed: October 27, 2025)
   - **Was**: Button tracked `isOpen` state but provided no visual feedback to users
   - **Fix**: Added visual state indicators:
     - Active state (widget open): Button opacity 0.7, purple shadow (rgba(124,77,255,0.35))
     - Idle state (widget closed): Button opacity 1.0, default shadow (rgba(44,62,80,0.18))
     - Hover effects now respect current state (only apply lift effect when closed)
   - **Impact**: Users can now clearly see whether the widget is open or closed
   - **Files Changed**: `public/widget.js` (toggleWidget function, hover event listeners)

**✅ Security: Wildcard Origin in postMessage** (Fixed: October 27, 2025)
   - **Was**: Widget sent messages with origin `'*'` allowing any site to intercept communication
   - **Fix**: Implemented origin validation using `document.referrer` in both WidgetHeader and useWidgetCommunication hook
   - **Details**: 
     - `WidgetHeader.tsx`: Now extracts origin from referrer before sending messages
     - `useWidgetCommunication.ts`: Added origin validation in message handler, rejects untrusted origins
     - `widget.js`: Already had proper origin validation in place
   - **Files Changed**: `src/components/WidgetHeader.tsx`, `src/hooks/useWidgetCommunication.ts`

