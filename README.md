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
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to Netlify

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


| Variable | Description | Default |
|----------|-------------|---------|
| `HUGGINGFACE_API_KEY` | Your HuggingFace API key | Required |
| `DEFAULT_HUGGINGFACE_MODEL` | Chat completion compatible model | Required, for example `mistralai/Mixtral-8x7B-Instruct-v0.1` |
| `VITE_HUGGINGFACE_AVAILABLE_MODELS` | List of models available to user | For example: `deepseek-ai/DeepSeek-V3-0324,meta-llama/Llama-3.1-8B-Instruct,meta-llama/Llama-3.2-3B-Instruct,Qwen/Qwen2.5-7B-Instruct` |

### Development (.env.local)
Create a `.env.local` file in the root directory for local development:

```env
# HuggingFace Configuration
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
VITE_DEFAULT_HUGGINGFACE_MODEL=mistralai/Mixtral-8x7B-Instruct-v0.1
VITE_HUGGINGFACE_AVAILABLE_MODELS=deepseek-ai/DeepSeek-V3-0324,meta-llama/Llama-3.1-8B-Instruct,meta-llama/Llama-3.2-3B-Instruct,Qwen/Qwen2.5-7B-Instruct
```

### Production (Netlify)
Configure these environment variables in your Netlify dashboard:

1. Go to your Netlify site dashboard
2. Navigate to Site settings > Environment variables
3. Add the following variables:

- `HUGGINGFACE_API_KEY`: Your HuggingFace API key
- `VITE_DEFAULT_HUGGINGFACE_MODEL`: The model to use
- `VITE_HUGGINGFACE_AVAILABLE_MODELS`: list of models available to the user

### Getting HuggingFace API Key

1. Go to https://huggingface.co/
2. Sign up or log in to your account
3. Go to Settings > Access Tokens
4. Create a new token with read permissions
5. Copy the token and use it as HUGGINGFACE_API_KEY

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
