# Widget Integration Guide

## Deploying to Netlify

### Prerequisites
- Netlify account
- GitHub repository connected to Netlify
- Environment variables configured in Netlify dashboard

### Environment Variables Required

Set these in Netlify Dashboard → Site Settings → Environment Variables:

**LLM Provider Keys** (at least one required):
- `HUGGINGFACE_API_KEY` or `OPENAI_API_KEY`

**Core Configuration**:
- `VITE_DEFAULT_MODEL` - Default LLM model (e.g., `mistralai/Mistral-7B-Instruct-v0.3`)
- `VITE_CHATBOT_NAME` - Chatbot display name
- `VITE_CHATBOT_ICON` - Icon filename in `/public` (e.g., `Arti_icon.png`)
- `CHATBOT_DOMAIN_EXPERTISE` - Domain knowledge context for the bot
- `VITE_COMPANY_NAME` - Company name (shown in widget footer)
- `VITE_COMPANY_WEBSITE` - Company website URL (linked in widget footer)

**Optional**:
- `ENABLE_RAG=true` - Enable RAG context retrieval
- `CUSTOM_SYSTEM_PROMPT=true` - Use custom system prompts
- `MAX_USER_MESSAGES=10` - Maximum messages per conversation
- `THROTTLING_INTERVAL=2000` - API rate limiting (ms)

### Build & Deploy

1. **Push to GitHub** - Netlify auto-deploys from your repository
2. **Build Command**: `npm run build`
3. **Publish Directory**: `dist`
4. **Functions Directory**: `netlify/functions`

Netlify will automatically:
- Build the widget and app
- Deploy Netlify Functions
- Generate a URL like `https://your-app.netlify.app`

---

## Embedding Widget on Customer Websites

### Basic Integration

Customer adds **one line** to their HTML:

```html
<script src="https://your-app.netlify.app/widget.js"></script>
```

The widget will:
- Create a floating chat button (bottom-right by default)
- Open chat interface in an iframe when clicked
- Work across all pages on customer's domain

### Custom Configuration

Add configuration **before** loading the script:

```html
<script>
  window.AIChatWidgetConfig = {
    position: 'bottom-left',        // 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
    buttonPhoto: 'custom-icon.png', // Icon filename (must be in your /public folder)
    buttonSubtitle: 'Chat with us!',
    buttonCta: 'Start Chat',
    startOpen: false,               // Auto-open on page load
    zIndex: 999999,                 // CSS z-index
    width: 400,                     // Widget width in pixels
    height: 600                     // Widget height in pixels
  };
</script>
<script src="https://your-app.netlify.app/widget.js"></script>
```

### Programmatic Control

Access the widget API after it loads:

```javascript
// Open widget
window.AIChatWidget.open();

// Close widget
window.AIChatWidget.close();

// Toggle widget
window.AIChatWidget.toggle();
```

---

## Testing Widget Integration

### Local Development

1. **Start dev server**: `npm run dev:netlify` (runs on `http://localhost:8888`)
2. **Test page**: Open `http://localhost:8888/test-widget.html`
3. **Note**: In dev mode, widget loads as ES module (`type="module"`)

### Test on External Domain

Serve `test-widget.html` from any web server and update script src:

```html
<!-- Development -->
<script type="module" src="http://localhost:8888/widget.js"></script>

<!-- Production -->
<script src="https://your-app.netlify.app/widget.js"></script>
```

---

## Cross-Origin Configuration

Already configured in `netlify.toml`:

- ✅ **`widget.js`**: CORS enabled (`Access-Control-Allow-Origin: *`)
- ✅ **`/widget` route**: No `X-Frame-Options` (allows iframe embedding)
- ✅ **API endpoints**: CORS enabled for cross-origin requests
- ✅ **`postMessage`**: Secure cross-frame communication

No additional setup needed for cross-domain embedding.

---

## Troubleshooting

**Widget doesn't appear:**
- Check browser console for errors
- Verify script URL is correct
- Ensure Netlify site is deployed and accessible

**Chat doesn't load:**
- Check environment variables in Netlify dashboard
- Verify API keys are valid
- Check Netlify Functions logs

**CORS errors:**
- Ensure `netlify.toml` headers are deployed
- Clear browser cache
- Verify Netlify build completed successfully

**Production build fails:**
- Run `npm run build` locally to test
- Check for TypeScript errors
- Verify all dependencies are in `package.json`

---

## Updating Widget Behavior

To customize branding without code changes:

1. Update environment variables in Netlify dashboard:
   - `VITE_CHATBOT_NAME`
   - `VITE_CHATBOT_ICON`
   - `VITE_WIDGET_BUTTON_SUBTITLE`
   - `VITE_WIDGET_BUTTON_CTA`
   - `VITE_WIDGET_POSITION`

2. Trigger redeploy in Netlify dashboard

Changes apply to all customer websites automatically.
