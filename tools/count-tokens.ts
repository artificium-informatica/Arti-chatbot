#!/usr/bin/env tsx
/**
 * Token Counter Utility
 * 
 * Counts tokens in a text file using tiktoken library with ChatGPT tokenization.
 * 
 * Usage:
 *   npx tsx tools/count-tokens.ts <file-path>
 *   npx tsx tools/count-tokens.ts netlify/functions/data/custom_system_prompt.md
 * 
 * Requirements:
 *   npm install tiktoken
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';

// Check if tiktoken is installed
let tiktoken: typeof import('tiktoken');
try {
  tiktoken = await import('tiktoken');
} catch {
  console.error('\n❌ Error: tiktoken library is not installed.');
  console.error('\nPlease install it by running:');
  console.error('  npm install tiktoken\n');
  process.exit(1);
}

// Parse command line arguments
const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`
Token Counter Utility
=====================

Counts tokens in a text file using tiktoken with ChatGPT tokenization.

Usage:
  npx tsx tools/count-tokens.ts <file-path>

Examples:
  npx tsx tools/count-tokens.ts netlify/functions/data/custom_system_prompt.md
  npx tsx tools/count-tokens.ts documents/company_info.md
  npx tsx tools/count-tokens.ts public/assistant_start_message.md

Options:
  --help, -h    Show this help message

Encoding:
  Uses cl100k_base encoding (GPT-4, text-embedding-ada-002)
  This is compatible with most modern LLMs including HuggingFace models.
`);
  process.exit(0);
}

const filePath = args[0];

try {
  // Resolve the file path
  const absolutePath = resolve(filePath);
  
  // Read the file content
  console.log(`\n📄 Reading file: ${filePath}`);
  const content = readFileSync(absolutePath, 'utf-8');
  
  // Get the encoding (cl100k_base is used by GPT-4)
  const encoding = tiktoken.get_encoding('cl100k_base');
  
  // Encode the text to tokens
  const tokens = encoding.encode(content);
  const tokenCount = tokens.length;
  
  // Calculate statistics
  const charCount = content.length;
  const wordCount = content.split(/\s+/).filter(word => word.length > 0).length;
  const lineCount = content.split('\n').length;
  
  const charsPerToken = charCount / tokenCount;
  const wordsPerToken = wordCount / tokenCount;
  
  // Display results
  console.log('\n📊 Token Analysis Results:');
  console.log('═'.repeat(50));
  console.log(`Total Tokens:           ${tokenCount.toLocaleString()}`);
  console.log(`Total Characters:       ${charCount.toLocaleString()}`);
  console.log(`Total Words:            ${wordCount.toLocaleString()}`);
  console.log(`Total Lines:            ${lineCount.toLocaleString()}`);
  console.log('─'.repeat(50));
  console.log(`Chars per Token:        ${charsPerToken.toFixed(2)}`);
  console.log(`Words per Token:        ${wordsPerToken.toFixed(2)}`);
  console.log(`Tokens per Word:        ${(1 / wordsPerToken).toFixed(2)}`);
  console.log('═'.repeat(50));
  
  // Context window implications
  console.log('\n💡 Context Window Implications:');
  console.log('─'.repeat(50));
  const contextSizes = [
    { model: 'GPT-4o-mini', size: 128000 },
    { model: 'GPT-4.1-mini', size: 128000 },
    { model: 'GPT-5-mini', size: 200000 },
    { model: 'Claude 3', size: 200000 },
    { model: 'Qwen/Qwen3-30B-A3B-Instruct-2507', size: 128000 }
  ];
  
  contextSizes.forEach(({ model, size }) => {
    const percentage = ((tokenCount / size) * 100).toFixed(1);
    const remaining = (size - tokenCount).toLocaleString();
    const status = tokenCount > size ? '❌ EXCEEDS' : '✅';
    console.log(`${status} ${model.padEnd(20)} ${percentage.padStart(5)}% (${remaining} tokens remaining)`);
  });
  
  console.log('\n✅ Token counting completed successfully.\n');
  
  // Free the encoding
  encoding.free();
  
} catch (error: unknown) {
  if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
    console.error(`\n❌ Error: File not found: ${filePath}\n`);
  } else if (error instanceof Error) {
    console.error(`\n❌ Error: ${error.message}\n`);
  } else {
    console.error(`\n❌ Error: An unknown error occurred\n`);
  }
  process.exit(1);
}
