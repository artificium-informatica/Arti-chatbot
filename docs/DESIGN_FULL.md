# AI Chatbot Application Design

## Overview

This document outlines the design for a single-page React + TypeScript chatbot application that integrates with external LLM providers (starting with HuggingFace). The application provides a clean, responsive interface for real-time conversations with AI models.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                     │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │   Header    │  │  Chat Area  │  │  Input Area     │  │
│  │ Component   │  │ Component   │  │  + Model Select │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
│                                                         │
│  ┌───────────────────┐  ┌─────────────────────────────┐  │
│  │ Message Store     │  │ Model Selection Store       │  │
│  │ (Context)         │  │ (Context)                   │  │
│  └───────────────────┘  └─────────────────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐  │
│  │   SessionStorage Service (Messages + Models)        │  │
│  └─────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│         HTTP Client → Netlify Functions (+ Model)       │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
                 ┌───────────────────────────┐
                 │    Netlify Functions      │
                 │  ┌─────────────────────┐  │
                 │  │ @huggingface/       │  │
                 │  │ inference Client    │  │
                 │  └─────────────────────┘  │
                 └───────────────────────────┘
                              │
                              ▼
                   ┌─────────────────────┐
                   │   HuggingFace API   │
                   └─────────────────────┘
```

### Technology Stack

#### Frontend
- **Framework**: React 19.1.1
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with responsive design
- **State Management**: React Context API
- **Storage**: Browser sessionStorage
- **Icons**: React Icons
- **Linting**: ESLint

#### Backend
- **Platform**: Netlify Functions (Serverless)
- **Runtime**: Node.js 20
- **AI Client**: @huggingface/inference (Official SDK)
- **Bundler**: esbuild
- **HTTP**: Built-in Netlify Functions handling

#### Deployment
- **Hosting**: Netlify
- **CDN**: Global edge network
- **Security**: Server-side API key management
- **SSL**: Automatic HTTPS certificates

## Component Architecture

### 1. App Component (`src/App.tsx`)
- **Responsibility**: Root component that orchestrates the entire application
- **Key Features**:
  - Provides message context to child components
  - Handles global error boundaries
  - Manages application-wide state

### 2. Header Component (`src/components/Header.tsx`)
- **Responsibility**: Top navigation and branding
- **Key Features**:
  - Simple logo display
  - Dark color scheme
  - Responsive design

### 3. ChatArea Component (`src/components/ChatArea.tsx`)
- **Responsibility**: Displays conversation history
- **Key Features**:
  - Auto-scroll to latest messages
  - Scroll-up functionality for message history
  - White/light background
  - Message bubbles with user/assistant styling
  - Loading indicators during AI responses

### 4. MessageInput Component (`src/components/MessageInput.tsx`)
- **Responsibility**: User input interface with model selection
- **Key Features**:
  - LLM model selection dropdown
  - Text input field
  - Send button
  - Enter key submission
  - Input validation
  - Disabled state during AI processing
  - Model error display

### 5. Footer Component (`src/components/Footer.tsx`)
- **Responsibility**: Application footer
- **Key Features**:
  - "Powered by Artificium Informatica" text
  - Link to LinkedIn company page
  - Responsive design

### 6. Message Component (`src/components/Message.tsx`)
- **Responsibility**: Individual message display
- **Key Features**:
  - User vs Assistant message styling
  - Timestamp display
  - Text content rendering

### 7. ModelSelector Component (`src/components/ModelSelector.tsx`)
- **Responsibility**: LLM model selection dropdown
- **Key Features**:
  - Dropdown with available models
  - User-friendly display names
  - Persistence of selection

### 8. ModelErrorAlert Component (`src/components/ModelErrorAlert.tsx`)
- **Responsibility**: Model-related error display
- **Key Features**:
  - Error message display
  - User dismissal capability

## Data Models

### Message Interface
```typescript
interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  status?: 'pending' | 'completed' | 'error';
}
```

### Chat Session Interface
```typescript
interface ChatSession {
  id: string;
  messages: Message[];
  createdAt: Date;
  lastUpdated: Date;
}
```

### LLM Configuration Interface
```typescript
interface LLMConfig {
  provider: 'huggingface' | 'openai';
  apiKey: string;
  model: string;
  baseUrl?: string;
}
```

### LLM Selection Interfaces
```typescript
interface LLMOption {
  id: string;
  name: string;
  displayName: string;
  isAvailable: boolean;
}

interface ModelSelectionState {
  selectedModel: string;
  availableModels: LLMOption[];
  modelError: string | null;
}
```

## State Management

### Message Context
- **Purpose**: Global state management for chat messages
- **Implementation**: React Context API
- **State Structure**:
  ```typescript
  interface MessageContextType {
    messages: Message[];
    isLoading: boolean;
    error: string | null;
    sendMessage: (content: string) => Promise<void>;
    clearMessages: () => void;
    loadMessageHistory: () => void;
  }
  ```

### Model Selection Context
- **Purpose**: Global state management for LLM model selection
- **Implementation**: React Context API with sessionStorage persistence
- **State Structure**:
  ```typescript
  interface ModelSelectionContextType {
    selectedModel: string;
    availableModels: LLMOption[];
    setSelectedModel: (modelId: string) => void;
    modelError: string | null;
    clearModelError: () => void;
  }
  ```

## Services

### 1. Chat Service (`src/services/chatService.ts`)
- **Responsibility**: Chat API communication via Netlify Functions
- **Key Methods**:
  - `sendMessage(messages: Message[], selectedModel?: string): Promise<Message>`
- **Features**:
  - Netlify Functions integration
  - Model parameter support
  - Error handling and retry logic
  - Message format standardization

### 2. Storage Service (`src/services/storageService.ts`)
- **Responsibility**: Browser storage management
- **Key Methods**:
  - `saveMessages(messages: Message[]): void`
  - `loadMessages(): Message[]`
  - `clearMessages(): void`
  - `saveSelectedModel(modelId: string): void`
  - `loadSelectedModel(): string | null`
- **Features**:
  - SessionStorage persistence
  - Model selection persistence
  - Data serialization/deserialization

### 3. Model Service (`src/services/modelService.ts`)
- **Responsibility**: LLM model configuration management
- **Key Methods**:
  - `getAvailableModels(): LLMOption[]`
  - `getDefaultModel(): string`
- **Features**:
  - Environment-driven configuration
  - Hardcoded fallback models
  - User-friendly display names

### 3. Configuration Service (`src/services/configService.ts`)
- **Responsibility**: Environment variable management
- **Key Methods**:
  - `getLLMConfig(): LLMConfig`
  - `validateEnvironment(): boolean`
- **Features**:
  - Environment variable loading
  - Configuration validation
  - Default value handling

### 4. RAG Service (`netlify/functions/utils/ragUtils.ts`)
- **Responsibility**: Retrieval-Augmented Generation for enhanced AI responses
- **Key Methods**:
  - `loadVectorStore(): Promise<void>` - Load document embeddings from JSON storage
  - `generateEmbedding(text: string): Promise<number[]>` - Create 384-dim embeddings via HuggingFace
  - `searchSimilar(query: string): Promise<VectorDocument[]>` - Find relevant documents using cosine similarity
  - `enhancePrompt(userMessage: string, basePrompt: string): Promise<string>` - Inject context into LLM prompts
- **Features**:
  - **Vector Storage**: File-based JSON storage with 384-dimensional embeddings
  - **Embedding Model**: sentence-transformers/all-MiniLM-L6-v2 via HuggingFace API
  - **Similarity Search**: ml-matrix cosine similarity with configurable threshold (0.7)
  - **Text Processing**: compromise.js for intelligent document chunking
  - **Context Injection**: Up to n=5 (n is configurable) relevant chunks automatically added to prompts
  - **Graceful Fallbacks**: System continues normally if RAG fails or vector store unavailable
  - **Path Resolution**: Multi-path fallback for vector store location (development/production)

#### RAG Data Model
```typescript
interface VectorDocument {
  id: string;
  content: string;
  embedding: number[];
  filename: string;
}

interface VectorStore {
  documents: VectorDocument[];
}
```

#### RAG Integration Flow
1. **Document Processing**: Text chunks converted to embeddings using prepare_vectors.js tools
2. **Query Processing**: User messages embedded using same model for consistency
3. **Similarity Search**: Cosine similarity finds most relevant document chunks
4. **Context Injection**: Relevant content automatically added to LLM prompts
5. **Enhanced Response**: AI generates responses using both conversation history and document context

## API Integration

### HuggingFace Integration

https://huggingface.co/docs/huggingface.js/inference/README

#### Implementation Approach
- **Client Library**: `@huggingface/inference` - Official HuggingFace.js Inference Client
- **Deployment**: Netlify Functions (serverless backend)
- **Authentication**: Server-side API key storage for security
- **Model Support**: Text generation models optimized for conversational AI

#### Client Initialization
```typescript
import { InferenceClient } from '@huggingface/inference';

const client = new InferenceClient(process.env.HUGGINGFACE_API_KEY);
```

#### Chat Completion API
The implementation uses exclusively the Chat Completion API for optimal conversation handling:

```typescript
const result = await client.chatCompletion({
  model: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
  messages: [
    { role: 'user', content: 'Hello!' },
    { role: 'assistant', content: 'Hi there!' },
    { role: 'user', content: 'How are you?' }
  ],
  max_tokens: MAX_TOKENS,
});
```

**Key Features:**
- **Native Conversation Format**: Messages maintain proper role-based structure
- **Context Preservation**: Full conversation history sent with each request
- **Optimal Performance**: Designed specifically for chat interactions
- **Model Compatibility**: Works with modern instruction-tuned models


## UI/UX Design

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                    Header (Dark)                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│               Chat Area (Light/White)                   │
│                                                         │
│  ┌─────────────────┐    ┌─────────────────┐            │
│  │   User Message  │    │  Assistant Msg  │            │
│  └─────────────────┘    └─────────────────┘            │
│                                                         │
│                    [Scroll Area]                        │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Input: [________________________] [Send]              │
├─────────────────────────────────────────────────────────┤
│              Footer (Powered by...)                     │
└─────────────────────────────────────────────────────────┘
```

### Responsive Design
- **Mobile**: Single column layout, optimized touch targets
- **Tablet**: Adaptive layout with comfortable spacing
- **Desktop**: Fixed max-width with centered content

### Color Scheme
- **Header**: Dark background (#1a1a1a or similar)
- **Main Area**: White or very light background (#ffffff, #fafafa)
- **User Messages**: Light blue background (#e3f2fd)
- **Assistant Messages**: Light gray background (#f5f5f5)
- **Accent Colors**: Blue for buttons and links (#1976d2)

## Environment Configuration

### Netlify Functions Environment Variables
```env
# Server-side configuration (secure)
HUGGINGFACE_API_KEY=your_actual_api_key_here
VITE_DEFAULT_HUGGINGFACE_MODEL=deepseek-ai/DeepSeek-V3-0324
```

### Supported Models

#### Available Models for User Selection
Users can select from the following Chat Completion compatible models:

- **DeepSeek V3** (`deepseek-ai/DeepSeek-V3-0324`) - Recommended, high-quality responses
- **Llama 3.1 8B** (`meta-llama/Llama-3.1-8B-Instruct`) - Balanced performance
- **Llama 3.2 3B** (`meta-llama/Llama-3.2-3B-Instruct`) - Fast responses  
- **Qwen 2.5 7B** (`Qwen/Qwen2.5-7B-Instruct`) - Good multilingual support

#### Model Configuration
```env
# Optional: Customize available models
VITE_HUGGINGFACE_AVAILABLE_MODELS=deepseek-ai/DeepSeek-V3-0324,meta-llama/Llama-3.1-8B-Instruct
```

#### Model Requirements
- **Chat Completion Support**: All models must support the Chat Completion API
- **Message Format**: Models should understand role-based conversation structure
- **Instruction Following**: Prefer instruction-tuned models for better responses
- **Compatibility Check**: Verify model support at https://huggingface.co/models

#### API Strategy


### Security Benefits
- **Server-side API Keys**: Never exposed to frontend/browser
- **CORS Protection**: Controlled access from specific origins
- **Rate Limiting**: Handled at function level
- **Error Sanitization**: Sensitive details not exposed to client

## User Interaction Flow

### Model Selection Process
1. **Initial Load**: Default model (DeepSeek V3) auto-selected
2. **Model Selection**: User clicks dropdown to choose preferred LLM
3. **Persistence**: Selected model saved to sessionStorage
4. **Visual Feedback**: Dropdown shows user-friendly model names
5. **Error Handling**: Model errors displayed with dismissal option

### Chat Interaction
1. **Model Context**: Selected model passed with each API request
2. **Message Limitation**: Recent 15 messages sent for token optimization
3. **Response Generation**: AI responds using selected model
4. **Session Persistence**: Both messages and model selection persist during session

## Error Handling Strategy

### Error Types
1. **Network Errors**: Connection failures, timeouts
2. **API Errors**: Invalid responses, rate limiting, authentication
3. **Validation Errors**: Invalid input, configuration errors
4. **Storage Errors**: SessionStorage quota exceeded

### Error Display
- **Toast Notifications**: For temporary errors
- **Inline Messages**: For input validation errors
- **Retry Mechanisms**: For network and temporary API errors
- **Fallback UI**: For critical errors

## Performance Considerations

### Optimization Strategies
1. **Message Virtualization**: For large chat histories
2. **Debounced Input**: Prevent excessive API calls
3. **Request Caching**: Cache identical requests
4. **Lazy Loading**: Code splitting for components
5. **Memory Management**: Clean up old messages when limit exceeded

### Bundle Size Management
- Tree shaking for unused code
- Dynamic imports for large dependencies
- Minimal external dependencies
- CSS optimization

## Security Considerations

### Data Protection
- API keys stored in environment variables only
- No sensitive data in localStorage/sessionStorage
- Input sanitization for XSS prevention
- HTTPS enforcement for production

### API Security
- API key validation before requests
- Request rate limiting
- Input length validation
- Error message sanitization

## Future Enhancements
1. **Custom Models**: Support for selecting conversational models from the list of available models - ✅ DONE!
2. **Vector Store Database**: Use vector store database containing additional data to supply LLM with specific domain knowledge - ✅ DONE!
   - **Implementation**: File-based JSON vector storage with 384-dimensional embeddings
   - **Processing Tools**: Automated document chunking and embedding generation scripts
   - **Integration**: Seamless RAG enhancement in chat.ts with graceful fallbacks
   - **Current Dataset**: 50 chunks from Krzyżacy novel for testing
3. **Export/Import**: Chat history export functionality
4. **Themes**: Dark/light mode toggle
5. **Voice Input**: Speech-to-text functionality
6. **Cloud Storage**: Persistent chat history
7. **Advanced RAG**: Expand vector store with larger document collections, semantic chunking strategies



## Development Guidelines

### Code Organization
```
src/
├── components/
│   ├── Header/
│   ├── ChatArea/
│   ├── MessageInput/
│   ├── Message/
│   └── Footer/
├── contexts/
│   └── MessageContext.tsx
├── services/
│   ├── llmService.ts
│   ├── storageService.ts
│   └── configService.ts
├── types/
│   └── index.ts
├── utils/
│   └── helpers.ts
└── styles/
    └── globals.css
```

### Coding Standards
- TypeScript strict mode enabled
- ESLint configuration enforced
- Component-based architecture
- Custom hooks for reusable logic
- Proper error boundaries
- Comprehensive type definitions

### Testing Strategy
- Unit tests for services and utilities
- Component testing with React Testing Library
- Integration tests for API interactions
- E2E tests for critical user flows
- Error scenario testing

## Deployment

### Netlify Deployment Architecture

#### Frontend (Static Site)
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Build Environment**: Node.js 18+
- **Static Assets**: React SPA with optimized bundles

#### Backend (Serverless Functions)
- **Functions Directory**: `netlify/functions`
- **Runtime**: Node.js 18
- **Bundler**: esbuild (configured in netlify.toml)
- **Dependencies**: @huggingface/inference, @netlify/functions

#### Configuration Files
```toml
# netlify.toml
[build]
  command = "npm run build"
  functions = "netlify/functions"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[functions]
  node_bundler = "esbuild"
```

#### Environment Variables Setup
1. **Local Development**: `.env.local` file
2. **Production**: Netlify Dashboard → Site Settings → Environment variables
3. **Security**: API keys stored server-side only

#### Benefits of Netlify Functions
- **Automatic Scaling**: Handles traffic spikes automatically
- **Global CDN**: Fast response times worldwide
- **Zero Configuration**: Built-in HTTPS, custom domains
- **Cost Effective**: Pay-per-execution model
- **Integration**: Seamless with static site deployment

### Build Process
1. Install dependencies (`npm install`)
2. TypeScript compilation check
3. Vite production build (frontend)
4. Functions bundling (esbuild)
5. Asset optimization and deployment

This design provides a solid foundation for building a scalable, maintainable chatbot application that meets all the specified requirements while allowing for future enhancements.

---



