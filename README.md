# AI-powered Virtual Assistant Application

A modern, responsive AI-powered Virtual Assistant application built with React, TypeScript, and Netlify Serverless Functions. Features real-time conversations with AI models through HuggingFace API integration.

## ✨ Features

- **Modern UI**: Clean, responsive design with message bubbles and typing indicators
- **Real-time Chat**: Live conversations with AI assistant
- **Session Storage**: Chat history persisted during browser session
- **Error Handling**: Robust error handling with user-friendly messages
- **Serverless Backend**: Netlify Functions for secure API calls
- **Mobile Responsive**: Optimized for smartphones, tablets, and desktop


UI based on [Figma project designed by slothUI](https://www.figma.com/community/file/1393822153168458311)

![Screenshot](./screenshot.png)


## 🚀 Quick Start

### Prerequisites

- Node.js 20+ installed
- HuggingFace account and API key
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
   
   # Edit .env.local and add your HuggingFace API key and LLM model of your choice
   ```

4. **Run the development server**
   ```bash
   # For frontend development
   npm run dev
   
   # For full-stack development with functions
   npm run dev:netlify
   ```

5. **Open your browser**
   - Frontend only: http://localhost:5173
   - With Netlify Functions: http://localhost:8888

## 🔑 Getting HuggingFace API Key

1. Visit [HuggingFace](https://huggingface.co/)
2. Sign up or log in to your account
3. Go to Settings → Access Tokens
4. Create a new token with read permissions
5. Copy the token to your `.env.local` file


## 🔧 Development Scripts

- `npm run dev` - Start development server (frontend only)
- `npm run dev:netlify` - Start with Netlify Functions
- `npm run build` - Build for production
- `npm run build:seo` - Build with SEO static files (recommended for production)
- `npm run generate:seo` - Generate static SEO HTML files only
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to Netlify

## 🔍 SEO Configuration

This project includes **production-grade SEO optimization** with full content pre-rendering for web crawlers while maintaining the React SPA experience for users.

⚠️ **Critical**: Search engines rank based on **actual page content** (500+ words), not just meta tags! Our hybrid approach solves the SPA SEO problem.

### The Problem with SPA SEO

Traditional React SPAs have two fatal SEO flaws:
1. **Client-side rendering**: Meta tags load via JavaScript (crawlers may miss them)
2. **No actual content**: Crawlers see only the shell HTML, no indexable text content

Result: Poor rankings, missing social previews, low keyword visibility.

### Our Solution

**Hybrid Architecture**: Different content for crawlers vs. users, served via Netlify redirects.

| Visitor Type | URL Visited | What They Get | Benefits |
|-------------|-------------|---------------|----------|
| **Googlebot** | `/en/about` | `/_seo/en/about.html` (static HTML) | ✅ 500-1000 words content<br>✅ All meta tags<br>✅ Proper H1/H2/H3<br>✅ Fast (8-12 KB)<br>✅ **No React SPA** |
| **User (Chrome)** | `/en/about` | `/index.html` (React SPA) | ✅ Full SPA experience<br>✅ Dynamic interactions<br>✅ Client-side routing |

### Building with SEO

```bash
# Recommended for production deployment
npm run build:seo
```

This command:
1. Builds the React app (`npm run build`)
2. Generates 12 static HTML files with **full page content** (6 pages × 2 languages)
3. Copies them to `dist/_seo/` for crawler serving via Netlify redirects

**Output**: Each SEO file contains:
- ✅ 500-1000 words of actual content (extracted from locale JSON files)
- ✅ All meta tags (title, description, keywords, OG, Twitter Card)
- ✅ Proper semantic HTML (H1, H2, H3, sections, lists)
- ✅ Internal navigation links
- ✅ Hreflang tags (bilingual EN/PL support)
- ✅ Schema.org structured data
- ✅ **Critically**: NO React SPA loading (crawlers see pure HTML)

**Why full content matters**: Google ranks based on content quality and quantity. Meta tags alone give you 20% of SEO value; content gives you the other 80%. See [`tools/SEO_CONTENT_PROBLEM.md`](tools/SEO_CONTENT_PROBLEM.md) for the full explanation.

### SEO Content Management

All SEO metadata is stored in locale JSON files:
- `src/locales/en/*.json` - English SEO content
- `src/locales/pl/*.json` - Polish SEO content

Each page has a `seo` section with:
- `title` - Page title
- `description` - Meta description
- `keywords` - SEO keywords
- `ogTitle` - Open Graph title (social media)
- `ogDescription` - Open Graph description

**Example** (`src/locales/en/about.json`):
```json
{
  "seo": {
    "title": "About Us - AI Solutions Company",
    "description": "Learn about our company...",
    "keywords": "AI company, development team, experts",
    "ogTitle": "About Us - AI Experts",
    "ogDescription": "Meet the team behind innovative solutions"
  }
}
```

### Testing SEO

```bash
# Test as a web crawler
curl -A "Googlebot" https://artificiuminformatica.pl/en/about

# Check for keywords meta tag
curl -A "Googlebot" https://artificiuminformatica.pl/en/about | grep "keywords"
```

**Tools for testing:**
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

📖 **Full documentation**: See [`tools/SEO_SETUP.md`](tools/SEO_SETUP.md) for complete setup guide

## 🌐 Deployment

### Netlify Deployment

1. **Build and deploy**
   ```bash
   npm run build
   npm run deploy
   ```

2. **Set environment variables in Netlify**
   - Go to Netlify dashboard
   - Site settings → Environment variables


3. **Domain configuration**
   - Custom domain setup in Netlify dashboard
   - HTTPS automatically configured


## 🧪 Testing the Integration

1. Start the development server with `npm run dev:netlify`
2. Open http://localhost:8888
3. Type a message and press Enter
4. Verify the AI responds correctly
5. Check browser console for any errors
6. Test error scenarios (invalid API key, network issues)

## 🔧 Configuration - Environment Variables for AI-powered Virtual Assistant

### Provider Configuration

The application supports multiple AI providers. Configure at least one provider's API key:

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
| `VITE_SHOW_LLM_SELECTION` | Enable model selection dropdown | `true` |
| `VITE_CHAT_LANGUAGE` | UI language (`en` or `pl`) | `en` |
| `VITE_MAX_MESSAGE_SIZE` | Character limit for user messages | `1000` |
| `VITE_CHATBOT_NAME` | Chatbot display name | `Arti` |
| `VITE_CHAT_ROUTE` | Route path for chat interface | `/` |

See `.env.local.example` for complete configuration options including backend settings (RAG, throttling, system prompts, etc.).

### Development (.env.local)
Create a `.env.local` file in the root directory for local development:

```env
# Provider API Keys (at least one required)
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Multi-provider model configuration (new format)
VITE_DEFAULT_MODEL=openai:gpt-4o-mini
VITE_AVAILABLE_MODELS=openai:gpt-4o,openai:gpt-4o-mini,huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507

# OR use legacy HuggingFace-only format (still supported)
# VITE_DEFAULT_HUGGINGFACE_MODEL=Qwen/Qwen3-30B-A3B-Instruct-2507
# VITE_HUGGINGFACE_AVAILABLE_MODELS=Qwen/Qwen3-30B-A3B-Instruct-2507,meta-llama/Llama-3.1-8B-Instruct

# UI Configuration
VITE_SHOW_LLM_SELECTION=true
VITE_CHAT_LANGUAGE=en
VITE_MAX_MESSAGE_SIZE=1000
# VITE_CHAT_ROUTE=/chat  # Optional: change chat route (default: /)
```

### Production (Netlify)
Configure these environment variables in your Netlify dashboard:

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

**UI Configuration**:
- `VITE_SHOW_LLM_SELECTION`: Enable model selection (true/false)
- `VITE_CHAT_LANGUAGE`: Language code (en/pl)
- `VITE_MAX_MESSAGE_SIZE`: Character limit for messages
- `VITE_CHAT_ROUTE`: Chat interface route path (default: `/`)

See `.env.local.example` for all available backend configuration options.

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
- Monitor API usage in HuggingFace dashboard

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
