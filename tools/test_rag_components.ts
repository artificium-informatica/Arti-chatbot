// run with `npx tsx tools/test_rag_components.ts`
import { SimpleRAG } from '../netlify/functions/utils/ragUtils.js';

// Utility function to safely get error message
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

// Simple test to verify RAG functionality
async function testRAG() {
  console.log('Local testing of basic RAG components...\n');
  
  // Mock API key for testing (will fail gracefully)
  const testApiKey = 'test-key';
  const rag = new SimpleRAG(testApiKey);
  
  // Test 1: Vector store existence
  console.log('1. Testing vector store existence...');
  try {
    const exists = await rag.vectorStoreExists();
    console.log(`   Vector store exists: ${exists}`);
  } catch (error) {
    console.log(`   Vector store check failed: ${getErrorMessage(error)}`);
  }
  
  // Test 2: Text chunking
  console.log('\n2. Testing text chunking...');
  const sampleText = "This is the first sentence. This is the second sentence with more content. This is a third sentence that should be in the same chunk if it's not too long.";
  try {
    const chunks = rag.chunkText(sampleText, 100);
    console.log(`   Created ${chunks.length} chunks:`);
    chunks.forEach((chunk, i) => {
      console.log(`   Chunk ${i + 1}: "${chunk.substring(0, 50)}..."`);
    });
  } catch (error) {
    console.log(`   Text chunking failed: ${getErrorMessage(error)}`);
  }
  
  // Test 3: Cosine similarity
  console.log('\n3. Testing cosine similarity...');
  try {
    const vec1 = [1, 0, 0];
    const vec2 = [1, 0, 0];
    const vec3 = [0, 1, 0];
    
    const similarity1 = rag.cosineSimilarity(vec1, vec2);
    const similarity2 = rag.cosineSimilarity(vec1, vec3);
    
    console.log(`   Similarity [1,0,0] vs [1,0,0]: ${similarity1} (should be 1.0)`);
    console.log(`   Similarity [1,0,0] vs [0,1,0]: ${similarity2} (should be 0.0)`);
  } catch (error) {
    console.log(`   Cosine similarity test failed: ${getErrorMessage(error)}`);
  }
  
  console.log('\n✅ Basic RAG components test completed!');

}

testRAG().catch(console.error);