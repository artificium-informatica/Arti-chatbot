## AI Agent Project Instructions (Keep It Lean)
IMPORTANT! DON'T CREATE A NEW DOCUMENTS UNLESS EXPLICITLY ASKED!
IMPORTANT! IF YOU NEED MORE DETAILS TO COMPLETE A TASK, ASK FIRST!

**PROJECT SCOPE**: This is an **embeddable AI chatbot widget** repository. NO static company website, NO landing pages, NO SEO tools. Widget-only functionality.

1. Start EVERY task by reading & aligning: `docs/REQUIREMENTS.md` (scope), `docs/DESIGN.md` (summary). If user requests a significant work read also `docs/DESIGN_FULL.md` (details). If behavior changes, update ONLY these existing docs (no new doc files) plus this file if guidance shifts.
2. Architecture (do not fight it):
	- React + TypeScript SPA (Vite). UI components in `src/components/*`; cross-cutting state via React Context in `src/contexts/*`.
	- Routing: React Router with widget route via `VITE_CHAT_ROUTE` (default: `/widget`). Simple routing for iframe embedding.
	- Services layer (`src/services/*`): Chat API (`chatService.ts`), model config (`modelService.ts`), storage/session (`storageService.ts`), predefined messages (`predefinedMessageService.ts`). Keep new logic here, not inside components.
	- Backend: Single Netlify Function `netlify/functions/chat.ts` orchestrates: system prompt injection → domain expertise tagging → optional RAG context → throttled LLM `chatCompletion` → structured JSON reply.
	- RAG utilities isolated in `netlify/functions/utils/ragUtils.ts`; API rate limiting in `apiThrottler.ts` (singleton FIFO queue + interval). Avoid duplicating these concerns.
	- Widget launcher: Built from `src/widget.ts` → `dist/widget.js` by Vite. Environment variables (`VITE_WIDGET_*`) injected at build time via `import.meta.env`. Customer overrides via `window.AIChatWidgetConfig`.
3. Message contract (frontend ↔ function): `{ role: 'user'|'assistant'|'system', content: string }`; function returns `{ message: { role:'assistant', content, timestamp, conversationEnded? } }`. Preserve order; never mutate input arrays in-place—always copy (see `chat.ts` pattern `let processed = [...messages]`).
4. Multi-provider LLM integration: Use provider factory pattern. Validate responses with `isValidChatResponse` before accessing `choices[0].message.content`.
5. Throttling: Always route new server-side chat calls through `APIThrottler.getInstance().throttledChatCompletion(...)`. Respect env vars `THROTTLING_INTERVAL` (ms) & `THROTTLING_QUEUE_LENGTH`. Reject gracefully if queue full (keep error text consistent).
6. RAG (optional): Enabled iff `ENABLE_RAG === 'true'`. Do NOT inline vector logic elsewhere. Use `SimpleRAG` methods (`vectorStoreExists()`, `searchSimilar()`). Context is appended as an assistant message with delimiter `---`. Maintain fallback: swallow errors, proceed without context.
7. System prompt: Only added if `CUSTOM_SYSTEM_PROMPT === 'true'` and file `netlify/functions/data/custom_system_prompt_{lang}.md` exists. If extending, keep file-based loading + logging via `logger`.
8. Domain expertise augmentation: Only modify the latest user message; preserve earlier history. Follow existing extraction of bolded short label if present.
9. Environment variable conventions:
	- Frontend-exposed must start with `VITE_` (e.g. `VITE_DEFAULT_MODEL`, `VITE_CHATBOT_ICON`).
	- Widget configuration: `VITE_CHATBOT_ICON`, `VITE_WIDGET_BUTTON_SUBTITLE`, `VITE_WIDGET_BUTTON_CTA`, `VITE_WIDGET_POSITION`, `VITE_WIDGET_WIDTH`, `VITE_WIDGET_HEIGHT`. These are injected into `src/widget.ts` at build time.
	- Customer branding: `VITE_CHATBOT_NAME`, `VITE_COMPANY_NAME`, `VITE_COMPANY_WEBSITE` (used in widget footer).
	- Server-only: Provider API keys (`HUGGINGFACE_API_KEY`, `OPENAI_API_KEY`, etc.), flags (`ENABLE_RAG`, `CUSTOM_SYSTEM_PROMPT`), limits (`MAX_USER_MESSAGES`, `OUTPUT_TOKENS_LIMIT`, throttling vars).
	- When adding new toggles, reflect them in all three design docs + README table.
10. Conversation end logic: `conversationEnded: true` when `(messages.length >= (maxUserInteractions-1)*2)` BEFORE sending assistant reply. Keep formula consistent unless requirement changes.
11. Error handling in `chat.ts`: Map provider issues → 503, client input issues → 400, unexpected → 500. Maintain JSON shape `{ error, details? }` so frontend parsing remains stable.
12. Frontend fetch logic lives in `chatService.ts` only. If adding streaming later, introduce a new method instead of overloading existing one; preserve current synchronous contract.
13. Performance & safety: Avoid adding global state outside contexts/services. No new dependencies unless indispensable; prefer extending existing utilities. Keep functions small & pure where possible.
14. Testing utilities: Rate limiting behavior validated via `tools/test-api-throttler.ts`. If changing throttler semantics, update that script alongside code.
15. Vector store path resolution already attempts multiple fallbacks—do NOT hardcode new paths; extend the `possiblePaths` array if absolutely required.
16. When implementing a new feature:
	 - Update requirements/design docs first.
	 - Add env flags (off by default) for backend features.
	 - Reuse or extend services; avoid pushing logic into components.
	 - Keep this file concise; trim obsolete notes.
17. Do NOT create new documentation files unless explicitly requested. Modify existing ones minimally & accurately. Keep PRs small.
18. Style: Consistent TypeScript strictness; prefer interfaces; guard all external outputs; log via `logger` (avoid raw `console` except in catch fallback warnings like current RAG pattern).
19. If uncertain: read design docs again before coding. When touching cross-cutting behavior (messages, throttling, RAG), scan related utils for side effects first.
20. Goal: Minimal, composable changes that respect established flow → messages in, optional augmentation layers, single throttled model call, structured response out.
21. Deployment Model: Each customer gets a separate Netlify deployment with their own configuration and branding.
22. To test the widget run `npm run dev:netlify` then open http://localhost:8888/widget or http://localhost:8888/test-widget.html. If you can't acquire port assume the service is running. 
