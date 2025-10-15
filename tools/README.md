# Development & Testing Tools

This directory contains utilities for development, testing, and analysis.

## Files

### `count-tokens.ts` - Token Counter Utility
Counts tokens in a text file using tiktoken with ChatGPT tokenization (cl100k_base encoding).

**Usage:**
```bash
npx tsx tools/count-tokens.ts <file-path>
npx tsx tools/count-tokens.ts netlify/functions/data/custom_system_prompt.md
```

**Features:**
- ✅ Uses tiktoken library (same as OpenAI ChatGPT)
- ✅ Provides detailed statistics (tokens, chars, words, lines)
- ✅ Shows context window usage for various LLM models
- ✅ Calculates chars/token and words/token ratios

**Requirements:**
```bash
npm install tiktoken
```

### `test-canonical-urls.ts` - Canonical URL Test
Tests that canonical URLs are correctly generated without query parameters to prevent duplicate content issues in Google Search Console.

**Usage:**
```bash
npx tsx tools/test-canonical-urls.ts
npx tsx tools/test-canonical-urls.ts --verbose
```

**Tests:**
- ✅ Basic homepage canonical URL
- ✅ Query parameter stripping (?ref=, ?utm_source=, etc.)
- ✅ Hash routing preservation (#about, #services, etc.)
- ✅ Combined hash + query scenarios
- ✅ Session IDs and tracking codes

**Why This Matters:**
- Prevents "Duplicate without user-selected canonical" errors in Google Search Console
- Consolidates SEO authority to clean base URLs
- Ensures all URL variations point to the same canonical URL

### `test-redirect-config.ts` - Redirect Configuration Test
Tests that the netlify.toml redirect rules are correctly configured for www to non-www redirect.

**Usage:**
```bash
npx tsx tools/test-redirect-config.ts
```

**Tests:**
- ✅ www to non-www redirect rule exists
- ✅ Redirect target is correct (non-www)
- ✅ 301 permanent redirect status
- ✅ Force flag enabled
- ✅ Redirect order (www redirect before SPA fallback)
- ✅ SPA fallback configuration

**Why This Matters:**
- Prevents "Page with redirect" errors in Google Search Console
- Ensures single canonical domain (non-www)
- Eliminates redirect chains for better SEO
- Consolidates domain authority

**After Deployment:**
Test live redirect with: `curl -I https://www.artificiuminformatica.pl/`

### `test-api-throttler.ts` - Main Test Script (TypeScript)
A comprehensive unit test that validates the APIThrottler queue processing and rate limiting using the **actual TypeScript implementation**.

**Key Features:**
- ✅ **Uses Real Implementation**: Directly imports and tests `../netlify/functions/utils/apiThrottler.ts`
- ✅ **Type Safety**: Full TypeScript support with proper type checking
- ✅ **Mock API Calls**: No real HuggingFace API calls (uses type-compatible MockInferenceClient)
- ✅ **Queue Overflow Testing**: Tests THROTTLING_QUEUE_LENGTH=15 limit with 20 rapid requests
- ✅ **Comprehensive Stats**: Tracks queue sizes, processing times, and rejection handling
- ✅ **Burst Traffic Simulation**: Validates both successful queuing and overflow rejection

## Usage

```bash
# Run the comprehensive APIThrottler test
npx tsx tools/test-api-throttler.ts

# Show help
npx tsx tools/test-api-throttler.ts --help
```

## Requirements

- `tsx` package for TypeScript execution: `npm install -g tsx` or use `npx tsx`

## Test Results

The test validates:

1. **Queue Processing**: 16 requests accepted (1 processing + 15 queued), 4 rejected
2. **Rate Limiting**: Exactly 1-second intervals maintained between API calls
3. **Queue Overflow**: Proper rejection when THROTTLING_QUEUE_LENGTH=15 is exceeded
4. **No Race Conditions**: Single processor handles all requests without conflicts
5. **Error Handling**: Queue overflow rejections handled gracefully

**Expected Results:**
- 16 successful requests, 4 rejected
- ~15-16 seconds total execution time
- Peak queue size of 15 requests (THROTTLING_QUEUE_LENGTH)
- Perfect 1-second throttling intervals

## Implementation Notes

The test uses a wrapper pattern with full TypeScript support:
1. `MockInferenceClient` - Type-compatible mock that simulates HuggingFace API with realistic timing
2. `TestAPIThrottlerWrapper` - Adds statistics tracking to the real APIThrottler singleton
3. `APIThrottler` - **Direct import from the actual TypeScript implementation** (`apiThrottler.ts`)

This approach ensures we're testing the **exact production code** while providing:
- ✅ **Full Type Safety**: TypeScript compilation catches type mismatches
- ✅ **Real Implementation**: No code duplication or drift from production
- ✅ **Mock API Calls**: No real API costs or network dependencies
- ✅ **Comprehensive Testing**: All edge cases and timing scenarios covered



The TypeScript test **conclusively validates** that the original APIThrottler implementation correctly handles burst traffic with proper 1-second rate limiting and FIFO queue processing, with full type safety and direct integration with the production code.