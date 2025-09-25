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
│  │ Component   │  │ Component   │  │  Component      │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐  │
│  │             Message Store (Context)                 │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐  │
│  │             SessionStorage Service                  │  │
│  └─────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│            HTTP Client → Netlify Functions              │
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
- **Runtime**: Node.js 18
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
- **Responsibility**: User input interface
- **Key Features**:
  - Text input field
  - Send button
  - Enter key submission
  - Input validation
  - Disabled state during AI processing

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

## Services

### 1. LLM Service (`src/services/llmService.ts`)
- **Responsibility**: Communication with external LLM APIs
- **Key Methods**:
  - `sendMessage(messages: Message[], config: LLMConfig): Promise<string>`
  - `validateConfig(config: LLMConfig): boolean`
- **Features**:
  - HuggingFace API integration
  - Error handling and retry logic
  - Request/response logging
  - Rate limiting awareness

### 2. Storage Service (`src/services/storageService.ts`)
- **Responsibility**: Browser storage management
- **Key Methods**:
  - `saveMessages(messages: Message[]): void`
  - `loadMessages(): Message[]`
  - `clearMessages(): void`
- **Features**:
  - SessionStorage persistence
  - Data serialization/deserialization
  - Storage quota management

### 3. Configuration Service (`src/services/configService.ts`)
- **Responsibility**: Environment variable management
- **Key Methods**:
  - `getLLMConfig(): LLMConfig`
  - `validateEnvironment(): boolean`
- **Features**:
  - Environment variable loading
  - Configuration validation
  - Default value handling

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
HUGGINGFACE_MODEL=microsoft/DialoGPT-medium
```

### Supported Models

#### Chat Completion Compatible Models (Required)
```env
# High-quality instruction-following models (recommended)
HUGGINGFACE_MODEL=mistralai/Mixtral-8x7B-Instruct-v0.1  # Excellent quality
HUGGINGFACE_MODEL=Qwen/Qwen2.5-7B-Instruct             # Good balance
HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf        # Reliable chat model
HUGGINGFACE_MODEL=HuggingFaceH4/zephyr-7b-beta         # Optimized for chat
HUGGINGFACE_MODEL=microsoft/DialoGPT-medium             # Fast, conversational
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

### Phase 2 Features
1. **OpenAI Integration**: Add support for OpenAI GPT models
2. **Rich Text Support**: Markdown rendering, code syntax highlighting
3. **Multiple Sessions**: Support for multiple chat sessions
4. **Export/Import**: Chat history export functionality
5. **Themes**: Dark/light mode toggle
6. **Voice Input**: Speech-to-text functionality

### Phase 3 Features
1. **User Authentication**: Login/logout functionality
2. **Cloud Storage**: Persistent chat history
3. **Collaborative Chats**: Multi-user sessions
4. **Custom Models**: Support for custom fine-tuned models
5. **Analytics**: Usage tracking and insights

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

## 🆕 Feature Proposal: User LLM Selection

### Overview
Add the ability for users to select their preferred Large Language Model (LLM) from a predefined list of HuggingFace Chat Completion compatible models. This enhances user experience by allowing them to choose models based on their specific needs (speed vs quality trade-offs).

### Feature Requirements

#### User Experience
- **Location**: Model selector integrated into the message input area
- **Interface**: Simple dropdown with model names only
- **Persistence**: Selection stored in `sessionStorage` (resets with browser session)
- **Error Handling**: Show error message and allow user to pick another model if selected model fails

#### Technical Specifications

##### 1. Model Configuration
```typescript
// Environment variable approach for flexibility
HUGGINGFACE_AVAILABLE_MODELS=deepseek-ai/DeepSeek-V3-0324,meta-llama/Llama-3.1-8B-Instruct,meta-llama/Llama-3.2-3B-Instruct,Qwen/Qwen2.5-7B-Instruct
HUGGINGFACE_DEFAULT_MODEL=deepseek-ai/DeepSeek-V3-0324
```

##### 2. Data Models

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
  lastError?: string;
}
```

##### 3. Frontend Components

###### ModelSelector Component
```typescript
interface ModelSelectorProps {
  selectedModel: string;
  availableModels: LLMOption[];
  onModelChange: (modelId: string) => void;
  disabled?: boolean;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({
  selectedModel,
  availableModels,
  onModelChange,
  disabled = false
}) => {
  return (
    <div className="model-selector">
      <select 
        value={selectedModel}
        onChange={(e) => onModelChange(e.target.value)}
        disabled={disabled}
        className="model-dropdown"
      >
        {availableModels.map(model => (
          <option key={model.id} value={model.id} disabled={!model.isAvailable}>
            {model.displayName}
          </option>
        ))}
      </select>
    </div>
  );
};
```

###### Integration in MessageInput Component
```typescript
const MessageInput: React.FC = () => {
  const { selectedModel, setSelectedModel, availableModels } = useModelSelection();
  
  return (
    <div className="message-input-container">
      <div className="input-controls">
        <ModelSelector 
          selectedModel={selectedModel}
          availableModels={availableModels}
          onModelChange={setSelectedModel}
          disabled={isLoading}
        />
        <div className="message-input-area">
          {/* Existing message input */}
        </div>
      </div>
    </div>
  );
};
```

##### 4. State Management

###### Model Selection Context
```typescript
interface ModelSelectionContextType {
  selectedModel: string;
  availableModels: LLMOption[];
  setSelectedModel: (modelId: string) => void;
  modelError: string | null;
  clearModelError: () => void;
}

const ModelSelectionContext = createContext<ModelSelectionContextType | undefined>(undefined);

export const useModelSelection = () => {
  const context = useContext(ModelSelectionContext);
  if (!context) {
    throw new Error('useModelSelection must be used within ModelSelectionProvider');
  }
  return context;
};
```

###### Storage Service Extension
```typescript
export class StorageService {
  // Existing methods...
  
  private MODEL_STORAGE_KEY = 'ai-chatbot-selected-model';
  
  saveSelectedModel(modelId: string): void {
    try {
      sessionStorage.setItem(this.MODEL_STORAGE_KEY, modelId);
    } catch (error) {
      console.error('Failed to save selected model:', error);
    }
  }
  
  loadSelectedModel(): string | null {
    try {
      return sessionStorage.getItem(this.MODEL_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to load selected model:', error);
      return null;
    }
  }
  
  clearSelectedModel(): void {
    try {
      sessionStorage.removeItem(this.MODEL_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear selected model:', error);
    }
  }
}
```

##### 5. Backend Integration

###### Chat Service Update
```typescript
export class ChatService {
  async sendMessage(
    messages: Message[], 
    selectedModel?: string
  ): Promise<Message> {
    try {
      const response = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map(msg => ({
            role: msg.role,
            content: msg.content,
          })),
          model: selectedModel, // Pass selected model
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || 'Failed to send message');
      }

      const data = await response.json();
      return {
        role: 'assistant',
        content: data.message.content,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('Chat service error:', error);
      throw error;
    }
  }
}
```

###### Netlify Function Enhancement
```typescript
// netlify/functions/chat.ts - No changes needed!
// The function already accepts optional model parameter
// and falls back to environment default
```

##### 6. Model Configuration Management

###### Environment Setup
```bash
# .env.local.example
HUGGINGFACE_API_KEY=your_actual_api_key_here

# Available models (comma-separated)
HUGGINGFACE_AVAILABLE_MODELS=deepseek-ai/DeepSeek-V3-0324,meta-llama/Llama-3.1-8B-Instruct,meta-llama/Llama-3.2-3B-Instruct,Qwen/Qwen2.5-7B-Instruct

# Default fallback model
HUGGINGFACE_DEFAULT_MODEL=deepseek-ai/DeepSeek-V3-0324
```

###### Model List Service
```typescript
export class ModelService {
  private static parseAvailableModels(): LLMOption[] {
    const modelsEnv = import.meta.env.VITE_HUGGINGFACE_AVAILABLE_MODELS;
    const defaultModel = import.meta.env.VITE_HUGGINGFACE_DEFAULT_MODEL;
    
    if (!modelsEnv) {
      // Hardcoded fallback list
      return [
        { 
          id: 'deepseek-ai/DeepSeek-V3-0324', 
          name: 'deepseek-ai/DeepSeek-V3-0324',
          displayName: 'DeepSeek V3 (Recommended)', 
          isAvailable: true 
        },
        { 
          id: 'meta-llama/Llama-3.1-8B-Instruct', 
          name: 'meta-llama/Llama-3.1-8B-Instruct',
          displayName: 'Llama 3.1 8B', 
          isAvailable: true 
        },
        { 
          id: 'meta-llama/Llama-3.2-3B-Instruct', 
          name: 'meta-llama/Llama-3.2-3B-Instruct',
          displayName: 'Llama 3.2 3B (Fast)', 
          isAvailable: true 
        },
        { 
          id: 'Qwen/Qwen2.5-7B-Instruct', 
          name: 'Qwen/Qwen2.5-7B-Instruct',
          displayName: 'Qwen 2.5 7B', 
          isAvailable: true 
        }
      ];
    }
    
    return modelsEnv.split(',').map(model => ({
      id: model.trim(),
      name: model.trim(),
      displayName: this.formatDisplayName(model.trim()),
      isAvailable: true
    }));
  }
  
  private static formatDisplayName(modelId: string): string {
    // Convert model IDs to user-friendly names
    const displayNames: Record<string, string> = {
      'deepseek-ai/DeepSeek-V3-0324': 'DeepSeek V3 (Recommended)',
      'meta-llama/Llama-3.1-8B-Instruct': 'Llama 3.1 8B',
      'meta-llama/Llama-3.2-3B-Instruct': 'Llama 3.2 3B (Fast)',
      'Qwen/Qwen2.5-7B-Instruct': 'Qwen 2.5 7B'
    };
    
    return displayNames[modelId] || modelId;
  }
  
  static getAvailableModels(): LLMOption[] {
    return this.parseAvailableModels();
  }
  
  static getDefaultModel(): string {
    return import.meta.env.VITE_HUGGINGFACE_DEFAULT_MODEL || 'deepseek-ai/DeepSeek-V3-0324';
  }
}
```

##### 7. Error Handling Strategy

###### Error Display Component
```typescript
const ModelErrorAlert: React.FC<{ error: string; onRetry: () => void; onModelChange: () => void }> = ({
  error,
  onRetry,
  onModelChange
}) => (
  <div className="model-error-alert">
    <p>Model Error: {error}</p>
    <div className="error-actions">
      <button onClick={onRetry}>Retry</button>
      <button onClick={onModelChange}>Choose Different Model</button>
    </div>
  </div>
);
```

###### Error Handling Flow
1. **Model Selection**: User selects a model from dropdown
2. **API Call**: Chat service sends request with selected model
3. **Error Detection**: If model-specific error occurs (model not supported, unavailable, etc.)
4. **User Notification**: Show error message with model name
5. **User Action**: Allow user to:
   - Retry with same model
   - Select different model from dropdown
6. **No Auto-Fallback**: Respect user choice, don't silently switch models

##### 8. UI/UX Design

###### Visual Design
- **Dropdown Style**: Matches existing input field styling
- **Position**: Left side of message input area
- **Width**: Auto-sized based on longest model name
- **Disabled State**: Grayed out during message sending
- **Loading State**: Show spinner during model switching

###### CSS Styling
```css
.model-selector {
  margin-right: 0.5rem;
}

.model-dropdown {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  font-size: 0.9rem;
  min-width: 180px;
}

.model-dropdown:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.model-error-alert {
  background: #fee;
  border: 1px solid #fcc;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border-radius: 4px;
}

.error-actions {
  margin-top: 0.5rem;
  display: flex;
  gap: 0.5rem;
}

.error-actions button {
  padding: 0.25rem 0.5rem;
  font-size: 0.8rem;
}
```

### Implementation Plan

#### Phase 1: Core Infrastructure
1. Create `LLMOption` and `ModelSelectionState` interfaces
2. Extend `StorageService` with model persistence methods
3. Create `ModelService` for configuration management
4. Set up environment variables for model configuration

#### Phase 2: UI Components
1. Build `ModelSelector` component
2. Integrate selector into `MessageInput` component
3. Create `ModelErrorAlert` component
4. Add responsive CSS styling

#### Phase 3: State Management
1. Create `ModelSelectionContext` and provider
2. Integrate with existing `ChatContext`
3. Add model selection to chat service calls
4. Implement error handling flow

#### Phase 4: Testing & Polish
1. Test all supported models
2. Verify error handling scenarios
3. Test persistence across page reloads
4. Responsive design validation

