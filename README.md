# AI Chatbot Widget

An embeddable AI chatbot widget built with React, TypeScript, and Netlify Serverless Functions. Designed for integration into customer websites with customizable branding and multi-provider LLM support.

## ✨ Features

- **Embeddable Widget**: Easy integration via script tag + iframe
- **Widget Launcher**: Floating button that opens chat interface
- **Multi-Provider LLM**: Support for HuggingFace, OpenAI (Anthropic ready)
- **Real-time Chat**: Live conversations with AI assistant
- **Customizable Branding**: Per-customer configuration (colors, icon, name)
- **Multilingual**: English and Polish support (configurable per deployment)
- **Session Storage**: Chat history persisted during browser session
- **RAG Support**: Optional Retrieval-Augmented Generation
- **Serverless Backend**: Netlify Functions for secure API calls
- **Mobile Responsive**: Optimized for all device sizes
- **API Throttling**: Rate limiting and queue management


UI based on [Figma project designed by slothUI](https://www.figma.com/community/file/1393822153168458311)

![Screenshot](./screenshot.png)


## 🚀 Quick Start

### Prerequisites

- Node.js 20+ installed
- At least one LLM provider API key (HuggingFace or OpenAI)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example file
   cp .env.local.example .env.local
   
   # Edit .env.local and configure for your customer deployment
   # See Configuration section below for all options
   ```

4. **Run the development server**
   ```bash
   # For full-stack development with functions
   npm run dev:netlify
   ```

5. **Open your browser**
   - Widget interface: http://localhost:8888/widget
   - Test page: http://localhost:8888/test-widget.html

## 🔑 Getting API Keys

### HuggingFace

1. Visit [HuggingFace](https://huggingface.co/)
2. Sign up or log in to your account
3. Go to Settings → Access Tokens
4. Create a new token with read permissions
5. Copy the token to your `.env.local` file

### OpenAI

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to API keys section
4. Create a new API key
5. Copy the key to your `.env.local` file


## 🔧 Development Scripts

- `npm run dev:netlify` - Start with Netlify Functions (recommended)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to Netlify

## 🎨 Widget Integration

Once deployed, integrate the widget into any website:

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <h1>Welcome to My Site</h1>
  
  <!-- Add widget script -->
  <script src="https://your-widget.netlify.app/widget.js"></script>
  
  <!-- Optional: Configure widget via window.AIChatWidgetConfig -->
  <script>
    window.AIChatWidgetConfig = {
      position: 'bottom-right',
      width: 400,
      height: 600
    };
  </script>
</body>
</html>
```

The widget will appear as a floating button in the specified position.

## 🌐 Deployment

### Per-Customer Deployment

Each customer gets their own Netlify deployment:

1. **Clone this repository for the customer**
   ```bash
   git clone https://github.com/yourusername/ai-chatbot-widget.git customer-name-widget
   cd customer-name-widget
   ```

2. **Configure customer environment variables**
   ```bash
   # Edit .env.local with customer-specific settings
   # See Configuration section below
   ```

3. **Create Netlify site**
   ```bash
   netlify sites:create --name customer-name-widget
   ```

4. **Set environment variables in Netlify**
   ```bash
   netlify env:import .env.local
   ```

5. **Deploy**
   ```bash
   npm run build
   netlify deploy --prod
   ```

6. **Provide integration code to customer**
   ```html
   <script src="https://customer-name-widget.netlify.app/widget.js"></script>
   ```


## 🧪 Testing the Widget

1. Start the development server with `npm run dev:netlify`
2. Open http://localhost:8888/test-widget.html to see the widget in action
3. Or open http://localhost:8888/widget directly to test the iframe view
4. Type a message and press Enter
5. Verify the AI responds correctly
6. Check browser console for any errors
7. Test error scenarios (invalid API key, network issues)

## 🔧 Configuration - Environment Variables for AI Chatbot Widget

### Provider Configuration

The widget supports multiple AI providers. Configure at least one provider's API key:

| Provider | Variable | Description |
|----------|----------|-------------|
| HuggingFace | `HUGGINGFACE_API_KEY` | Your HuggingFace API key |
| OpenAI | `OPENAI_API_KEY` | Your OpenAI API key |
| Anthropic | `ANTHROPIC_API_KEY` | Your Anthropic API key (Phase 3) |

### Model Configuration

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_DEFAULT_MODEL` | Default model with optional provider prefix | `openai:gpt-4o-mini` or `huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507` |
| `VITE_AVAILABLE_MODELS` | Comma-separated models with optional provider prefixes | `openai:gpt-4o,openai:gpt-4o-mini,huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507` |
| `VITE_DEFAULT_HUGGINGFACE_MODEL` | Legacy: HuggingFace default model | `Qwen/Qwen3-30B-A3B-Instruct-2507` |
| `VITE_HUGGINGFACE_AVAILABLE_MODELS` | Legacy: HuggingFace models list | `Qwen/Qwen3-30B-A3B-Instruct-2507,meta-llama/Llama-3.1-8B-Instruct` |

**Model Format Options:**
- Explicit: `provider:model` (e.g., `openai:gpt-4o-mini`)
- Inferred: Just `model` (provider inferred from model name, e.g., `gpt-4o-mini` → OpenAI)

### UI Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_SHOW_LLM_SELECTION` | Enable model selection dropdown | `false` |
| `VITE_CHAT_LANGUAGE` | UI language (`en` or `pl`) | `en` |
| `VITE_MAX_MESSAGE_SIZE` | Character limit for user messages | `500` |
| `VITE_CHATBOT_NAME` | Chatbot display name | `Arti` |
| `VITE_COMPANY_NAME` | Customer company name | Required |
| `VITE_COMPANY_WEBSITE` | Customer website URL | Required |
| `VITE_CHAT_ROUTE` | Widget route path | `/widget` |

### Widget Appearance

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_CHATBOT_ICON` | Icon filename in public/ | `Arti_icon.png` |
| `VITE_WIDGET_BUTTON_SUBTITLE` | Button subtitle text | `Ask our AI assistant!` |
| `VITE_WIDGET_BUTTON_CTA` | Call-to-action text | `Ask Arti` |
| `VITE_WIDGET_POSITION` | Position (`bottom-right`, `bottom-left`, etc.) | `bottom-right` |
| `VITE_WIDGET_WIDTH` | Widget width in pixels | `400` |
| `VITE_WIDGET_HEIGHT` | Widget height in pixels | `600` |

See `.env.local.example` for complete configuration options including backend settings (RAG, throttling, system prompts, etc.).

### Development (.env.local)
Create a `.env.local` file in the root directory for local development:

```env
# Provider API Keys (at least one required)
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Model configuration
VITE_DEFAULT_MODEL=openai:gpt-4o-mini
VITE_AVAILABLE_MODELS=openai:gpt-4o,openai:gpt-4o-mini,huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507

# Customer Configuration
VITE_CHATBOT_NAME=Arti
VITE_COMPANY_NAME=Customer Company Name
VITE_COMPANY_WEBSITE=https://customer-website.com

# Widget Appearance
VITE_CHATBOT_ICON=Arti_icon.png
VITE_WIDGET_BUTTON_SUBTITLE=Ask our AI assistant!
VITE_WIDGET_BUTTON_CTA=Ask Arti
VITE_WIDGET_POSITION=bottom-right
VITE_WIDGET_WIDTH=400
VITE_WIDGET_HEIGHT=600

# UI Configuration
VITE_SHOW_LLM_SELECTION=false
VITE_CHAT_LANGUAGE=en
VITE_MAX_MESSAGE_SIZE=500
VITE_CHAT_ROUTE=/widget

# Backend Configuration
MAX_USER_MESSAGES=10
OUTPUT_TOKENS_LIMIT=500
ENABLE_RAG=true
CUSTOM_SYSTEM_PROMPT=true
CHATBOT_DOMAIN_EXPERTISE=customer service and support
THROTTLING_INTERVAL=2000
THROTTLING_QUEUE_LENGTH=5
```

### Production (Netlify)
Configure these environment variables in your Netlify dashboard for each customer deployment:

1. Go to your Netlify site dashboard
2. Navigate to Site settings > Environment variables
3. Add the required variables:

**Provider API Keys** (at least one required):
- `HUGGINGFACE_API_KEY`: Your HuggingFace API key
- `OPENAI_API_KEY`: Your OpenAI API key
- `ANTHROPIC_API_KEY`: Your Anthropic API key (Phase 3)

**Model Configuration**:
- `VITE_DEFAULT_MODEL`: Default model with provider prefix (e.g., `openai:gpt-4o-mini`)
- `VITE_AVAILABLE_MODELS`: Comma-separated list of models with provider prefixes

**Customer Configuration** (customize per customer):
- `VITE_CHATBOT_NAME`: Customer's chatbot name
- `VITE_COMPANY_NAME`: Customer company name
- `VITE_COMPANY_WEBSITE`: Customer website URL

**Widget Configuration** (customize per customer):
- `VITE_CHATBOT_ICON`: Icon filename
- `VITE_WIDGET_BUTTON_SUBTITLE`: Button subtitle
- `VITE_WIDGET_BUTTON_CTA`: Call-to-action text
- `VITE_WIDGET_POSITION`: Widget position
- `VITE_WIDGET_WIDTH`: Width in pixels
- `VITE_WIDGET_HEIGHT`: Height in pixels

**UI Configuration**:
- `VITE_SHOW_LLM_SELECTION`: Enable model selection (true/false)
- `VITE_CHAT_LANGUAGE`: Language code (en/pl)
- `VITE_MAX_MESSAGE_SIZE`: Character limit for messages
- `VITE_CHAT_ROUTE`: Widget route path (default: `/widget`)

**Backend Configuration**:
- `MAX_USER_MESSAGES`: Conversation limit
- `OUTPUT_TOKENS_LIMIT`: Token limit
- `ENABLE_RAG`: Enable RAG (true/false)
- `CUSTOM_SYSTEM_PROMPT`: Enable custom prompts (true/false)
- `CHATBOT_DOMAIN_EXPERTISE`: Domain specialization
- `THROTTLING_INTERVAL`: Rate limit interval (ms)
- `THROTTLING_QUEUE_LENGTH`: Queue size

See `.env.local.example` for all available options.

### Getting API Keys

**HuggingFace:**
1. Go to https://huggingface.co/
2. Sign up or log in to your account
3. Go to Settings > Access Tokens
4. Create a new token with read permissions
5. Copy the token and use it as `HUGGINGFACE_API_KEY`

**OpenAI:**
1. Go to https://platform.openai.com/
2. Sign up or log in to your account
3. Navigate to API keys section
4. Create a new API key
5. Copy the key and use it as `OPENAI_API_KEY`

### Security Notes

- Never commit API keys to version control
- Use different API keys for development and production
- Regularly rotate your API keys
- Monitor API usage in provider dashboards
- Each customer deployment should have isolated API keys

## 🐛 Troubleshooting

**Common Issues:**

1. **API Key Error**: Verify your HuggingFace API key is correct
2. **Model Compatibility**: Ensure your model supports Chat Completion API
3. **Model Loading**: Some models may take time to load initially
4. **CORS Issues**: Use `npm run dev:netlify` for local development
5. **Rate Limiting**: HuggingFace has rate limits; wait and retry

**Debug Steps:**

1. Check browser console for errors
2. Verify environment variables are set
3. Test API key with HuggingFace directly
4. Check network tab for failed requests

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request
