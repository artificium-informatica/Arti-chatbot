# Requirements

1. The web page implements a AI-powered Virtual Assistant functionality. **DONE**
2. Web Interface requirements:  
2.1. The web page is a single page **DONE**  
2.2. It should be accessible for smartphones and laptops. **DONE**  
2.3. A header with simple logo and dark color. **DONE**  
2.4. Main area where the interaction (chat history) is visible - white or very light color background **DONE**  
2.5. If chat history is too bit to fit on screen show only latest part of the history but allow to scroll up to browse earlier history. **DONE**  
2.6. Bottom area (visible all the time) which a place for next user input **DONE**  
2.7. Footer with centered text "Powered by Artificium Informatica" with link to web page   **DONE**  
3. It has an interface to external LLM (the LLM responds based on user chat history) **DONE**  
4. The external LLM provider is configurable and web page communicates with it via API with API_KEY. User can select their preferred Large Language Model (LLM) from a predefined list of HuggingFace Chat Completion compatible models.  **DONE**  
5. The code should be written in TypeScript and React. **DONE**  
6. Basic RAG functionality **DONE** 

## Current limitations

6. Current Limitation: Basic multi-user experience achieved by a single-user-per-browser-session AI-powered Virtual Assistant design. The current chat application does NOT support multiple users accessing it simultaneously with properly maintained conversation state for each user.
7. Current Limitation: No authentication and authorization. 


## Additional Implementation Details

8. LLM Provider: Start with HuggingFace integration (OpenAI support to be added later) **DONE**
9. Message Storage: Chat history stored in browser sessionStorage (persists during session, cleared on tab close) **DONE**
10. Message Format: Text-only messages initially (no rich content/markdown support) **DONE**
11. Error Handling: Standard error handling for API failures, network issues, and rate limiting **DONE**
12. Configuration: API keys and provider settings via environment variables **DONE**
13. Message Types: Support for user messages and assistant responses only **DONE**
14. Use serverless Functions for API calls to LLM. Use in Netlify: create API routes that handle LLM requests server-side then call it from the frontend. **DONE**
15. Security: API throttling - delay between consecutive chatCompletion() calls to LLM (located in serverless function) and limiting number of concurrent calls in the queue **DONE**

## Configurability requirements

Configurability through environment variables
- configurable maximum number of user interactions before end of chat **DONE**
- configurable maximum size of message input from the user (in characters) **DONE**
- use of RAG - if set then RAG is turned on **DONE**
- custom system prompt - if set, store full info in the system prompt (system prompt content read from a file with ${domainExpertise} placeholder substitution) **DONE**
- custom intro & closing messages **DONE**
- enable/disable ability to select from a list of multiple LLMs **DONE**
- set throttling interval and queue lenght **DONE**
- limit of output tokens from LLM **DONE**


## TODOs
- feature: support many inference providers: Huggingface, OpenAI, Anthropic
- feature: log user inputs with timestamp to a file on server/network drive using netlify functions
- feature: log all errors to file on server/network drive using netlify functions