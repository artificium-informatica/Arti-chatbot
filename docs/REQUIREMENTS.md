# Requirements - AI Chatbot Widget

## Widget Purpose
This is an **embeddable AI chatbot widget** designed to be integrated into customer websites. It is NOT a standalone company website.

## Core Requirements

1. Embeddable widget with AI-powered Virtual Assistant functionality. **DONE**
2. Widget Interface requirements:  
2.1. Widget can be embedded as an iframe or via launcher script **DONE**  
2.2. Should be accessible on smartphones and laptops. **DONE**  
2.3. A header with chatbot branding **DONE**  
2.4. Main chat area where the interaction (chat history) is visible - white or very light color background **DONE**  
2.5. If chat history is too big to fit on screen show only latest part of the history but allow to scroll up to browse earlier history. **DONE**  
2.6. Bottom area (visible all the time) which a place for next user input **DONE**  
2.7. Footer with widget branding   **DONE**  
3. It has an interface to external LLM (the LLM responds based on user chat history) **DONE**  
4. The external LLM provider is configurable and communicates with it via API with API_KEY. User can select their preferred Large Language Model (LLM) from a predefined list of models from multiple providers.  **DONE**  
5. The code should be written in TypeScript and React. **DONE**  
6. Basic RAG functionality **DONE**  
7. Widget launcher script (widget.ts → widget.js) for easy customer integration **DONE**  
8. Multi-language support (en/pl) configurable per deployment **DONE**  
9. User-selectable LLM models from multiple providers (HuggingFace, OpenAI) **DONE** - Anthropic infrastructure ready
10. Customizable welcome and end-of-conversation messages loaded from bilingual markdown files (en/pl) **DONE**  
11. Legal information modal with bilingual support (Polish/English) **DONE** 

## Current limitations

8. Current Limitation: Basic multi-user experience achieved by a single-user-per-browser-session AI-powered Virtual Assistant design. The current chat application does NOT support multiple users accessing it simultaneously with properly maintained conversation state for each user.
9. Current Limitation: No authentication and authorization. 


## Additional Implementation Details

10. LLM Provider: Multi-provider support (HuggingFace, OpenAI) **DONE**
11. Message Storage: Chat history stored in browser sessionStorage (persists during session, cleared on tab close) **DONE**
12. Message Format: Text-only messages initially (no rich content/markdown support) **DONE**
13. Error Handling: Standard error handling for API failures, network issues, and rate limiting **DONE**
14. Configuration: API keys and provider settings via environment variables **DONE**
15. Message Types: Support for user messages and assistant responses only **DONE**
16. Use serverless Functions for API calls to LLM. Use in Netlify: create API routes that handle LLM requests server-side then call it from the frontend. **DONE**
17. Security: API throttling - delay between consecutive chatCompletion() calls to LLM (located in serverless function) and limiting number of concurrent calls in the queue **DONE**
18. Widget Routing: Simple /widget route for iframe embedding **DONE**

## Configurability requirements

Configurability through environment variables (per-customer deployment)
- configurable maximum number of user interactions before end of chat **DONE**
- configurable maximum size of message input from the user (in characters) **DONE**
- configurable widget route path (default: `/widget`) **DONE**
- use of RAG - if set then RAG is turned on **DONE**
- custom system prompt - if set, store full info in the system prompt (system prompt content read from a file with ${domainExpertise} placeholder substitution) **DONE**
- custom intro & closing messages with bilingual support (en/pl) **DONE**
- enable/disable ability to select from a list of multiple LLMs **DONE**
- set throttling interval and queue length **DONE**
- limit of output tokens from LLM **DONE**
- multi-provider model configuration with provider prefix support **DONE**
- UI language selection (en/pl) configurable per deployment **DONE**
- widget appearance (icon, colors, position, size) **DONE**
- customer branding (name, website) **DONE**


## TODOs
- ✅ ~~feature: support many inference providers: Huggingface, OpenAI, Anthropic~~ **DONE** - HuggingFace ✅ and OpenAI ✅ providers implemented with factory pattern and model inference
- feature: add Anthropic Claude provider (Phase 3) - infrastructure ready, factory supports it, needs AnthropicProvider.ts implementation
- ✅ ~~feature: bilingual UI support (English/Polish)~~ **DONE** - Language service and bilingual message files implemented
- feature: log user inputs with timestamp to a file on server/network drive using netlify functions
- feature: log all errors to file on server/network drive using netlify functions
- feature: analytics dashboard for customer usage tracking
- feature: conversation export functionality