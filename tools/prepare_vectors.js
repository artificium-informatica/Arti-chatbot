import fs from 'fs';
import path from 'path';
import { InferenceClient } from '@huggingface/inference';
import nlp from 'compromise';

// Load environment variables from .env.local
function loadEnvFile() {
  try {
    const envContent = fs.readFileSync('.env.local', 'utf8');
    const lines = envContent.split('\n');
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...valueParts] = trimmed.split('=');
        if (key && valueParts.length > 0) {
          process.env[key.trim()] = valueParts.join('=').trim();
        }
      }
    }
  } catch (error) {
    console.error('Could not load .env.local file:', error.message);
  }
}

// Load environment variables
loadEnvFile();

// Configuration
const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY;
const EMBEDDING_MODEL = 'sentence-transformers/all-MiniLM-L6-v2';
const MAX_CHUNKS = 100; // Limit for testing - process only first MAX_CHUNKS chunks
const CHUNK_SIZE = 1024; // characters

if (!HUGGINGFACE_API_KEY) {
  console.error('Error: HUGGINGFACE_API_KEY environment variable is required');
  process.exit(1);
}

const client = new InferenceClient(HUGGINGFACE_API_KEY);

function chunkText(text, maxSize = 500) {
  try {
    const doc = nlp(text);
    const sentences = doc.sentences().out('array');
    const chunks = [];
    let currentChunk = '';
    
    for (const sentence of sentences) {
      const trimmedSentence = sentence.trim();
      if (currentChunk.length + trimmedSentence.length < maxSize) {
        currentChunk += (currentChunk ? ' ' : '') + trimmedSentence;
      } else {
        if (currentChunk && currentChunk.length > 10) {
          chunks.push(currentChunk);
        }
        currentChunk = trimmedSentence;
      }
    }
    
    if (currentChunk && currentChunk.length > 10) {
      chunks.push(currentChunk);
    }
    
    return chunks.filter(chunk => chunk.length > 10);
  } catch (error) {
    console.error('Error with compromise, falling back to simple chunking:', error);
    // Fallback to simple splitting
    const words = text.split(/\s+/);
    const chunks = [];
    for (let i = 0; i < words.length; i += 100) {
      const chunk = words.slice(i, i + 100).join(' ');
      if (chunk.length > 10) {
        chunks.push(chunk);
      }
    }
    return chunks;
  }
}

async function generateEmbedding(text) {
  try {
    const response = await client.featureExtraction({
      model: EMBEDDING_MODEL,
      inputs: text
    });
    
    // Handle different response formats
    if (Array.isArray(response)) {
      if (Array.isArray(response[0])) {
        return response[0];
      }
      return response;
    }
    
    return [response];
  } catch (error) {
    console.error('Error generating embedding for text:', text.substring(0, 100), error);
    throw error;
  }
}

async function processDocuments() {
  const inputDir = './documents';
  const outputPath = './netlify/functions/data/vector_store.json';
  
  console.log(`Starting document processing (limited to first ${MAX_CHUNKS} chunks for testing)...`);
  
  // Check if documents directory exists
  if (!fs.existsSync(inputDir)) {
    console.error(`Documents directory not found: ${inputDir}`);
    process.exit(1);
  }
  
  // Get all text files
  const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.txt') || f.endsWith('.md'));
  
  if (files.length === 0) {
    console.error('No text files found in documents directory');
    process.exit(1);
  }
  
  console.log(`Found ${files.length} document(s) to process:`, files);
  
  const documents = [];
  let totalChunksProcessed = 0;
  
  for (const file of files) {
    if (totalChunksProcessed >= MAX_CHUNKS) {
      console.log(`\nReached maximum chunk limit (${MAX_CHUNKS}), stopping processing.`);
      break;
    }
    
    console.log(`\nProcessing ${file}...`);
    
    try {
      const content = fs.readFileSync(path.join(inputDir, file), 'utf8');
      console.log(`File size: ${content.length} characters`);
      
      const chunks = chunkText(content, CHUNK_SIZE);
      console.log(`Created ${chunks.length} chunks (will process first ${Math.min(chunks.length, MAX_CHUNKS - totalChunksProcessed)})`);
      
      const chunksToProcess = chunks.slice(0, MAX_CHUNKS - totalChunksProcessed);
      
      for (let i = 0; i < chunksToProcess.length; i++) {
        console.log(`Processing chunk ${i + 1}/${chunksToProcess.length} (${totalChunksProcessed + i + 1}/${MAX_CHUNKS} total)...`);
        
        try {
          const embedding = await generateEmbedding(chunksToProcess[i]);
          
          documents.push({
            id: `${file}_chunk_${i}`,
            content: chunksToProcess[i],
            embedding: embedding,
            filename: file
          });
          
          // Rate limiting - wait between API calls
          await new Promise(resolve => setTimeout(resolve, 200));
          
        } catch (error) {
          console.error(`Failed to process chunk ${i + 1} of ${file}:`, error);
          // Continue with other chunks
        }
      }
      
      totalChunksProcessed += chunksToProcess.length;
      
    } catch (error) {
      console.error(`Failed to read file ${file}:`, error);
      continue;
    }
  }
  
  if (documents.length === 0) {
    console.error('No documents were successfully processed');
    process.exit(1);
  }
  
  // Ensure output directory exists
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Save vector store
  fs.writeFileSync(outputPath, JSON.stringify({ documents }, null, 2));
  
  console.log(`\n✅ Successfully created vector store with ${documents.length} document chunks`);
  console.log(`Vector store saved to: ${outputPath}`);
  
  // Display some statistics
  const avgEmbeddingLength = documents.length > 0 ? 
    documents.reduce((sum, doc) => sum + doc.embedding.length, 0) / documents.length : 0;
  console.log(`Average embedding dimension: ${Math.round(avgEmbeddingLength)}`);
  console.log(`Average chunk length: ${Math.round(documents.reduce((sum, doc) => sum + doc.content.length, 0) / documents.length)} characters`);
  
  console.log(`\\n🎯 Test vector store created! You can now:`);
  console.log(`1. Start the development server: npm run dev:netlify`);
  console.log(`2. Test with queries about the first part of "${files[0]}"`);
  console.log(`3. To process more chunks, increase MAX_CHUNKS in tools/prepare_vectors_limited.js`);
}

// Run the processing
processDocuments().catch(error => {
  console.error('Document processing failed:', error);
  process.exit(1);
});