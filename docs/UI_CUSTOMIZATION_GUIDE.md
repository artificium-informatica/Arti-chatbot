# UI Customization Guide

This guide explains how to customize the colors and appearance of static UI components in the AI Chatbot application.

## Table of Contents
- [Color Scheme Overview](#color-scheme-overview)
- [Global Settings](#global-settings)
- [Component Customization](#component-customization)
- [Quick Color Reference](#quick-color-reference)

---

## Color Scheme Overview

The application uses a consistent color palette across all components:

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Blue | `#1976d2` | Links, user messages, accents |
| Dark Purple | `#1f1442` | Header background |
| Light Gray | `#f8f9fa` | Footer, social bar, input background |
| White | `#ffffff` | Main background, text areas |
| Dark Text | `#333` | Primary text color |
| Gray Text | `#6b7280` | Secondary text, placeholders |
| Border Gray | `#e5e5e5` | Borders and dividers |

---

## Global Settings

### Main Background & Text Colors
**File:** `src/index.css` or `src/styles/global.css`

```css
html {
  background-color: #ffffff;  /* Main background */
}

:root {
  color: #333;                /* Main text color */
  background-color: #ffffff;  /* Root background */
}

body {
  background-color: #ffffff;  /* Body background */
}
```

### Links
**File:** `src/index.css` or `src/styles/global.css`

```css
a {
  color: #1976d2;            /* Link color */
}

a:hover {
  text-decoration: underline;
}
```

---

## Component Customization

### 1. Header
**File:** `src/components/Header.css`

```css
.header {
  background-color: #1f1442;  /* Header background (dark purple) */
  border-bottom: 1px solid #333;  /* Bottom border */
}

.header-title {
  color: #ffffff;             /* Title text color */
}

.header-subtitle {
  color: #cccccc;             /* Subtitle text color */
}
```

**Customization tip:** For a lighter header, try `background-color: #2c3e50;` or `#34495e;`

---

### 2. Social Bar
**File:** `src/components/SocialBar.css`

```css
.social-bar {
  background-color: #f8f9fa;  /* Social bar background (light gray) */
  border-top: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
}

.social-icon-link {
  color: #4b5563;             /* Icon color */
}

.social-icon-link:hover {
  background-color: #333333;  /* Hover background (dark) */
  color: #ffffff;             /* Hover text color */
}
```

---

### 3. Chat Area
**File:** `src/components/ChatArea.css`

```css
.chat-area {
  background-color: #ffffff;  /* Chat area background */
}

.chat-messages::-webkit-scrollbar-track {
  background: #f1f1f1;        /* Scrollbar track */
}

.chat-messages::-webkit-scrollbar-thumb {
  background: #c1c1c1;        /* Scrollbar thumb */
}
```

---

### 4. Messages

#### User Messages
**File:** `src/components/Message.css`

```css
.message-user .message-avatar {
  background-color: #1976d2;  /* User avatar background (blue) */
  color: white;               /* Avatar text color */
}

.message-user .message-bubble {
  background-color: #e3f2fd;  /* User message bubble (light blue) */
  color: #1976d2;             /* User message text (blue) */
}
```

#### Assistant Messages
**File:** `src/components/Message.css`

```css
.message-assistant .message-avatar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Assistant avatar (purple gradient) */
  color: white;
}

.message-assistant .message-bubble {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8eef7 100%);
  /* Assistant message bubble (light gray gradient) */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
```

**Customization tip:** For solid colors instead of gradients:
```css
.message-assistant .message-avatar {
  background-color: #764ba2;  /* Solid purple */
}

.message-assistant .message-bubble {
  background-color: #f5f7fa;  /* Solid light gray */
}
```

---

### 5. Message Input
**File:** `src/components/MessageInput.css`

```css
.message-input-container {
  background-color: #ffffff;  /* Input container background */
  border-top: 1px solid #e5e5e5;
}

.input-wrapper {
  background-color: #f8f9fa;  /* Input field background (light gray) */
  border: 1px solid #e1e5e9;  /* Input border */
}

.input-wrapper:focus-within {
  border-color: #1976d2;      /* Focused border (blue) */
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
}

.message-input {
  color: #333;                /* Input text color */
}

.message-input::placeholder {
  color: #6b7280;             /* Placeholder text color */
}

.send-button {
  background-color: #1976d2;  /* Send button (blue) */
  color: white;
}

.send-button:hover {
  background-color: #1565c0;  /* Send button hover (darker blue) */
}

.send-button:disabled {
  background-color: #e0e0e0;  /* Disabled button (gray) */
  color: #9e9e9e;
}
```

---

### 6. Footer
**File:** `src/components/Footer.css`

```css
.footer {
  background-color: #f8f9fa;  /* Footer background (light gray) */
  border-top: 1px solid #e5e5e5;
}

.footer-text {
  color: #6b7280;             /* Footer text color (gray) */
}

.footer-link {
  color: #1976d2;             /* Footer link color (blue) */
}

.footer-link:hover {
  color: #1565c0;             /* Footer link hover (darker blue) */
}
```

---

### 7. Welcome Message
**File:** `src/components/WelcomeMessage.css`

```css
.welcome-message-title {
  color: #2c3e50;             /* Welcome title (dark gray) */
}

.welcome-message-subtitle {
  color: #34495e;             /* Welcome subtitle (medium gray) */
}

.welcome-message-description {
  color: #4a5568;             /* Description text (gray) */
}

.feature-item-text {
  color: #4a5568;             /* Feature text (gray) */
}
```

---

## Quick Color Reference

### Changing the Primary Color Theme

To change from blue to another color (e.g., green), update these values:

**Current (Blue):** `#1976d2`
**Example (Green):** `#10b981`

Files to update:
1. `src/index.css` or `src/styles/global.css` - Links
2. `src/components/Message.css` - User avatar and message bubble
3. `src/components/MessageInput.css` - Send button and focus border
4. `src/components/Footer.css` - Footer links

### Changing the Header Color

**File:** `src/components/Header.css`

Current dark purple: `#1f1442`

Alternatives:
- Navy blue: `#1e3a8a`
- Dark teal: `#134e4a`
- Dark gray: `#1f2937`
- Black: `#000000`

### Creating a Dark Theme

For a complete dark theme, update these files:

```css
/* src/index.css or src/styles/global.css */
html, body, #root {
  background-color: #1a1a1a;  /* Dark background */
  color: #e5e5e5;             /* Light text */
}

/* src/components/ChatArea.css */
.chat-area {
  background-color: #1a1a1a;
}

/* src/components/MessageInput.css */
.message-input-container {
  background-color: #2d2d2d;
}

.input-wrapper {
  background-color: #3a3a3a;
  border-color: #4a4a4a;
}

/* src/components/Footer.css */
.footer {
  background-color: #2d2d2d;
  border-top-color: #4a4a4a;
}
```

---

## Tips

1. **Consistency:** Use the same color values across components for a cohesive look
2. **Contrast:** Ensure sufficient contrast between text and background (WCAG AA: 4.5:1 for normal text)
3. **Testing:** Test on both desktop and mobile devices after making changes
4. **Backup:** Always keep a backup of original values before making changes
5. **Build:** Run `npm run build` to see changes in production mode

---

## Color Accessibility

Recommended contrast ratios (WCAG 2.1):
- Normal text: 4.5:1 minimum
- Large text (18pt+): 3:1 minimum
- UI components: 3:1 minimum

Use tools like [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) to verify your color choices.
