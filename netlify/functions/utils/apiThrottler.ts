import { InferenceClient } from '@huggingface/inference';
import { logger } from './logger';

// Type guard for chat response validation
export function isValidChatResponse(result: unknown): result is { choices: Array<{ message: { content: string } }> } {
  if (typeof result !== 'object' || result === null) {
    return false;
  }
  
  const response = result as Record<string, unknown>;
  
  if (!('choices' in response) || !Array.isArray(response.choices)) {
    return false;
  }
  
  const choices = response.choices as unknown[];
  if (choices.length === 0) {
    return false;
  }
  
  const firstChoice = choices[0] as Record<string, unknown>;
  if (!('message' in firstChoice)) {
    return false;
  }
  
  const message = firstChoice.message as Record<string, unknown>;
  return typeof message?.content === 'string';
}

// Simple global throttling mechanism (1 API call per second)
interface ChatCompletionParams {
  model: string;
  messages: Array<{ role: string; content: string }>;
  max_tokens?: number;
  [key: string]: unknown; // Index signature for HuggingFace compatibility
}

interface QueuedRequest {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  client: InferenceClient;
  params: ChatCompletionParams;
}

export class APIThrottler {
  private static instance: APIThrottler;
  private queue: QueuedRequest[] = [];
  private lastCallTime: number = 0;
  private readonly queueLength = process.env.THROTTLING_QUEUE_LENGTH ? parseInt(process.env.THROTTLING_QUEUE_LENGTH, 10) : 15; // Prevent unbounded queue growth
  private readonly throttlingInterval = process.env.THROTTLING_INTERVAL ? parseInt(process.env.THROTTLING_INTERVAL, 10) : 1000; // interval between processing consecutive calls
  private processing = false;

  static getInstance(): APIThrottler {
    if (!APIThrottler.instance) {
      APIThrottler.instance = new APIThrottler();
    }
    return APIThrottler.instance;
  }

  async throttledChatCompletion(client: InferenceClient, params: ChatCompletionParams): Promise<unknown> {
    return new Promise((resolve, reject) => {
        if (this.queue.length < this.queueLength) {
            this.queue.push({ resolve, reject, client, params });
            this.processQueue();
        } else { 
            logger.log('APIThrottler: Queue full, rejecting request'); 
            reject(new Error('APIThrottler: Too many requests, please try again later')); 
        }
    });
  }

  private async processQueue(): Promise<void> {
    if (this.processing || this.queue.length === 0) {
      return;
    }

    this.processing = true;

    while (this.queue.length > 0) {
      const now = Date.now();
      const timeSinceLastCall = now - this.lastCallTime;

      if (timeSinceLastCall < this.throttlingInterval) {
        const waitTime = this.throttlingInterval - timeSinceLastCall;
        logger.log(`Throttling: waiting ${waitTime}ms before next API call`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }

      const request = this.queue.shift();
      if (!request) break;

      try {
        logger.log(`Processing API call, ${this.queue.length} requests remaining in queue`);
        this.lastCallTime = Date.now();
        const result = await request.client.chatCompletion(request.params);
        request.resolve(result);
      } catch (error) {
        // Preserve error information for better debugging
        if (error instanceof Error) {
          // Pass through the original Error object with stack trace
          request.reject(error);
        } else if (error && typeof error === 'object') {
          // For error-like objects, create a new Error and preserve properties
          const errorMessage = 'message' in error ? String(error.message) : String(error);
          const wrappedError = new Error(errorMessage);
          
          // Preserve additional error properties
          Object.assign(wrappedError, error);
          
          request.reject(wrappedError);
        } else {
          // For primitive values, create a simple Error
          request.reject(new Error(`API call failed: ${String(error)}`));
        }
      }
    }

    this.processing = false;
  }
}
