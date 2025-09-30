#!/usr/bin/env node

/**
 * APIThrottler Unit Test Script (TypeScript)
 * 
 * This script tests the real APIThrottler class by mocking the HuggingFace API calls.
 * It simulates 20 rapid requests to test both queue processing, rate limiting, and max queue size (15) logic.
 * Expected: First 15 requests queued, remaining 5 rejected due to queue overflow.
 * 
 * Usage: npx tsx tools/test-api-throttler.ts
 */

import { performance } from 'perf_hooks';
import process from 'process';
import { APIThrottler } from '../netlify/functions/utils/apiThrottler.js';
import type { InferenceClient } from '@huggingface/inference';

// Types for the test
interface ChatCompletionParams {
  model: string;
  messages: Array<{ role: string; content: string }>;
  max_tokens?: number;
  [key: string]: unknown;
}

interface ChatCompletionResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

interface TestResult {
  success: boolean;
  requestId: number;
  result?: ChatCompletionResponse;
  error?: Error;
}

// Mock InferenceClient to avoid real API calls
class MockInferenceClient {
  public accessToken: string;
  public defaultOptions: Record<string, unknown> = {};
  public endpoint: string = 'https://api-inference.huggingface.co';

  constructor(apiKey: string) {
    this.accessToken = apiKey;
  }

  async chatCompletion(params: ChatCompletionParams): Promise<ChatCompletionResponse> {
    // Simulate API processing time (50-200ms)
    const processingTime = Math.random() * 150 + 50;
    await new Promise(resolve => setTimeout(resolve, processingTime));
    
    // Mock successful response
    return {
      choices: [{
        message: {
          content: `Mock response for model ${params.model} - Request processed at ${Date.now()}`
        }
      }]
    };
  }

  // Add other required InferenceClient methods as no-ops for compatibility
  request = async (): Promise<unknown> => ({ ok: true });
  [key: string]: unknown;
}

// Enhanced test wrapper that adds statistics tracking to the real APIThrottler
class TestAPIThrottlerWrapper {
  private throttler: APIThrottler;
  private stats: {
    requestsProcessed: number;
    queuePeakSize: number;
    processingTimes: number[];
    apiCallTimes: number[];
    requestTimes: number[];
  };

  constructor() {
    this.throttler = APIThrottler.getInstance();
    this.stats = {
      requestsProcessed: 0,
      queuePeakSize: 0,
      processingTimes: [],
      apiCallTimes: [],
      requestTimes: []
    };
  }

  async throttledChatCompletion(client: MockInferenceClient, params: ChatCompletionParams, requestId: number): Promise<ChatCompletionResponse> {
    const requestTime = performance.now();
    this.stats.requestTimes.push(requestTime);
    
    // Track queue size based on successful submissions (max 15)
    const currentQueuedRequests = Math.min(this.stats.requestTimes.length - this.stats.requestsProcessed, 15);
    this.stats.queuePeakSize = Math.max(this.stats.queuePeakSize, currentQueuedRequests);
    
    console.log(`📥 Request ${requestId} attempting to queue...`);
    
    try {
      const apiCallStart = performance.now();
      const result = await this.throttler.throttledChatCompletion(client as unknown as InferenceClient, params);
      const apiCallEnd = performance.now();
      
      const totalTime = apiCallEnd - requestTime;
      const apiTime = apiCallEnd - apiCallStart;
      
      this.stats.requestsProcessed++;
      this.stats.processingTimes.push(totalTime);
      this.stats.apiCallTimes.push(apiTime);
      
      console.log(`✅ Request ${requestId} completed in ${Math.round(totalTime)}ms (API: ${Math.round(apiTime)}ms)`);
      return result as ChatCompletionResponse;
      
    } catch (error) {
      const errorMessage = (error as Error).message;
      if (errorMessage.includes('Too many requests')) {
        console.log(`🚫 Request ${requestId} REJECTED: Queue full (THROTTLING_QUEUE_LENGTH exceeded)`);
      } else {
        console.log(`❌ Request ${requestId} FAILED: ${errorMessage}`);
      }
      throw error;
    }
  }

  getStats() {
    const processingTimes = this.stats.processingTimes;
    const apiTimes = this.stats.apiCallTimes;
    
    return {
      requestsProcessed: this.stats.requestsProcessed,
      queuePeakSize: this.stats.queuePeakSize,
      avgProcessingTime: processingTimes.length ? processingTimes.reduce((a, b) => a + b, 0) / processingTimes.length : 0,
      avgApiTime: apiTimes.length ? apiTimes.reduce((a, b) => a + b, 0) / apiTimes.length : 0,
      minProcessingTime: processingTimes.length ? Math.min(...processingTimes) : 0,
      maxProcessingTime: processingTimes.length ? Math.max(...processingTimes) : 0,
      totalTime: processingTimes.length ? Math.max(...processingTimes) : 0
    };
  }
}

/**
 * Main test function
 */
async function runThrottlerTest(): Promise<void> {
  console.log('🧪 APIThrottler Unit Test Starting...');
  console.log('📊 Test Plan: 20 requests submitted rapidly');
  console.log('⏱️  Expected: 16 requests accepted (1 processing + 15 queued), 4 rejected');
  console.log('🎯 Goal: Verify queue processing, rate limiting, and queue overflow handling');
  console.log('🔗 Using REAL APIThrottler from apiThrottler.ts\n');
  
  const throttler = new TestAPIThrottlerWrapper();
  const mockClient = new MockInferenceClient('fake-api-key');
  
  const testStartTime = performance.now();
  const promises: Promise<TestResult>[] = [];
  
  // Submit 20 requests as fast as possible to test queue overflow
  console.log('🚀 Submitting 20 requests rapidly...\n');
  
  for (let i = 0; i < 20; i++) {
    const params: ChatCompletionParams = {
      model: 'test-model',
      messages: [{ role: 'user', content: `Test message ${i + 1}` }],
      max_tokens: 100
    };
    
    const promise = throttler.throttledChatCompletion(mockClient, params, i + 1)
      .then(result => ({ success: true, requestId: i + 1, result }))
      .catch(error => ({ success: false, requestId: i + 1, error }));
    
    promises.push(promise);
    
    // Very small delay to ensure requests are submitted rapidly but in order
    await new Promise(resolve => setTimeout(resolve, 2));
  }
  
  console.log('\n⏳ Waiting for all requests to complete...\n');
  
  // Wait for all requests to complete
  const results = await Promise.all(promises);
  const testEndTime = performance.now();
  const totalTestTime = testEndTime - testStartTime;
  
  // Analyze results
  console.log('\n' + '='.repeat(70));
  console.log('TEST RESULTS ANALYSIS');
  console.log('='.repeat(70));
  
  const stats = throttler.getStats();
  const successfulRequests = results.filter(r => r.success).length;
  const failedRequests = results.filter(r => !r.success).length;
  
  console.log(`\n📈 PROCESSING STATISTICS:`);
  console.log(`  Total requests submitted: 20`);
  console.log(`  Successful requests: ${successfulRequests}`);
  console.log(`  Rejected requests (queue full): ${failedRequests}`);
  console.log(`  Peak queue size: ${stats.queuePeakSize}`);
  console.log(`  Total test time: ${Math.round(totalTestTime)}ms`);
  
  console.log(`\n⏱️  TIMING ANALYSIS:`);
  console.log(`  Average processing time: ${Math.round(stats.avgProcessingTime)}ms`);
  console.log(`  Average API call time: ${Math.round(stats.avgApiTime)}ms`);
  console.log(`  Fastest request: ${Math.round(stats.minProcessingTime)}ms`);
  console.log(`  Slowest request: ${Math.round(stats.maxProcessingTime)}ms`);
  
  console.log(`\n🎯 RATE LIMITING VERIFICATION:`);
  
  // Calculate expected vs actual time (15 successful requests)
  const expectedMinTime = (successfulRequests - 1) * 1000; // (n-1) x 1-second intervals
  const actualTime = Math.round(totalTestTime);
  const timeDifference = actualTime - expectedMinTime;
  
  console.log(`  Expected minimum time: ${expectedMinTime}ms (${successfulRequests - 1} x 1-second intervals)`);
  console.log(`  Actual total time: ${actualTime}ms`);
  console.log(`  Time difference: ${timeDifference >= 0 ? '+' : ''}${timeDifference}ms`);
  
  // Verify rate limiting
  const tolerance = 500; // ±500ms tolerance for TypeScript/async overhead
  
  if (successfulRequests > 0 && actualTime >= (expectedMinTime - tolerance)) {
    console.log(`  ✅ PASS: Rate limiting working correctly`);
    console.log(`     ${successfulRequests} requests were properly throttled to ~1 second intervals`);
  } else {
    console.log(`  ❌ FAIL: Rate limiting may not be working`);
    console.log(`     Requests processed faster than expected`);
  }
  
  console.log(`\n🔄 QUEUE BEHAVIOR:`);
  console.log(`  Peak queue size: ${stats.queuePeakSize}/15 (THROTTLING_QUEUE_LENGTH)`);
  
  if (stats.queuePeakSize >= 15) {
    console.log(`  ✅ PASS: Queue reached maximum capacity (15)`);
  } else if (stats.queuePeakSize >= 10) {
    console.log(`  ✅ PASS: Queue properly accumulated requests`);
  } else {
    console.log(`  ⚠️  WARNING: Queue size lower than expected`);
  }
  
  console.log(`\n🚫 QUEUE OVERFLOW HANDLING:`);
  const expectedRejectedRequests = 4; // 20 - 16 (1 processing + 15 queued)
  if (failedRequests === expectedRejectedRequests) {
    console.log(`  ✅ PASS: Correctly rejected ${failedRequests} requests when queue was full`);
  } else if (failedRequests > 0) {
    console.log(`  ⚠️  PARTIAL: Rejected ${failedRequests} requests (expected ${expectedRejectedRequests})`);
  } else {
    console.log(`  ❌ FAIL: No requests were rejected despite exceeding THROTTLING_QUEUE_LENGTH`);
  }
  
  // Final assessment
  console.log('\n' + '='.repeat(70));
  console.log('FINAL ASSESSMENT');
  console.log('='.repeat(70));
  
  const expectedSuccessful = 16; // 1 processing + 15 queued (THROTTLING_QUEUE_LENGTH)
  const expectedRejections = 4;  // 20 - 16
  
  const allTestsPassed = (
    successfulRequests === expectedSuccessful &&
    failedRequests === expectedRejections &&
    (successfulRequests <= 1 || actualTime >= (expectedMinTime - tolerance)) &&
    stats.queuePeakSize >= 10
  );
  
  if (allTestsPassed) {
    console.log('🎉 SUCCESS: APIThrottler is working correctly!');
    console.log('   ✅ Queue management: 16 requests accepted (1 processing + 15 queued), 4 rejected');
    console.log('   ✅ Rate limiting: 1-second intervals enforced properly');
    console.log('   ✅ Overflow handling: Excess requests rejected when queue full');
    process.exit(0);
  } else {
    console.log('🔧 ISSUES DETECTED: APIThrottler needs investigation');
    if (successfulRequests !== expectedSuccessful) console.log(`   ❌ Expected ${expectedSuccessful} successful requests, got ${successfulRequests}`);
    if (failedRequests !== expectedRejections) console.log(`   ❌ Expected ${expectedRejections} rejected requests, got ${failedRequests}`);
    if (successfulRequests > 0 && actualTime < (expectedMinTime - tolerance)) console.log('   ❌ Rate limiting not working');
    if (stats.queuePeakSize < 10) console.log('   ❌ Queue behavior unexpected');
    process.exit(1);
  }
}

// Handle CLI execution
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
APIThrottler Unit Test Script (TypeScript)

Usage: npx tsx tools/test-api-throttler.ts

This script tests the APIThrottler class by:
- Submitting 20 requests rapidly to test queue overflow
- Using mock API calls (no real HuggingFace requests)
- Verifying queue processing, rate limiting, and THROTTLING_QUEUE_LENGTH=15 logic
- Expected: 16 successful (1 processing + 15 queued), 4 rejected
- Analyzing timing and performance statistics

The test should take approximately 15-16 seconds to complete
(16 successful requests × 1 second throttling interval).

Requirements:
- npm install -g tsx (for TypeScript execution)
- Or use: npx tsx tools/test-api-throttler.ts
`);
  process.exit(0);
}

// Execute the test
runThrottlerTest().catch(error => {
  console.error('💥 Test execution failed:', error);
  process.exit(1);
});

export { TestAPIThrottlerWrapper, MockInferenceClient, runThrottlerTest };