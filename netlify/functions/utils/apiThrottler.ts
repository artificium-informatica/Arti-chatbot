import type { InferenceProvider, ChatCompletionParams, ChatCompletionResponse } from '../providers/InferenceProvider';
import { logger } from './logger';

interface QueuedRequest {
  resolve: (value: ChatCompletionResponse) => void;
  reject: (error: Error) => void;
  provider: InferenceProvider;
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

  async throttledChatCompletion(provider: InferenceProvider, params: ChatCompletionParams): Promise<ChatCompletionResponse> {
    return new Promise((resolve, reject) => {
        if (this.queue.length < this.queueLength) {
            this.queue.push({ resolve, reject, provider, params });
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
        logger.log(`Processing ${request.provider.providerId} API call, ${this.queue.length} requests remaining in queue`);
        this.lastCallTime = Date.now();
        const result = await request.provider.chatCompletion(request.params);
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
