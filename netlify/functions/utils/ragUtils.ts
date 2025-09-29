import { InferenceClient } from '@huggingface/inference';
import { Matrix } from 'ml-matrix';
import nlp from 'compromise';
import * as fs from 'fs';
import * as path from 'path';

// Use process.cwd() as a fallback for Netlify Functions
const getCurrentDir = () => {
  try {
    // Try to get the current working directory
    return process.cwd();
  } catch {
    return '/tmp';
  }
};

const __dirname = getCurrentDir();

// Configuration constants
const VECTOR_STORE_ENABLED = true;
const VECTOR_SIMILARITY_THRESHOLD = 0.4;
const VECTOR_MAX_RESULTS = 5;
const EMBEDDING_MODEL = 'sentence-transformers/all-MiniLM-L6-v2';
const CHUNK_SIZE = 1024; // characters

interface VectorDocument {
  id: string;
  content: string;
  embedding: number[];
  filename: string;
}

interface VectorStore {
  documents: VectorDocument[];
}

export class SimpleRAG {
  private client: InferenceClient;
  private vectorStore: VectorStore | null = null;
  
  constructor(apiKey: string) {
    this.client = new InferenceClient(apiKey);
  }
  
  // Load vector store
  async loadVectorStore(): Promise<void> {
    try {
      // Try multiple possible paths for vector store
      const possiblePaths = [
        path.join(__dirname, 'netlify/functions/data/vector_store.json'),
        path.join(__dirname, '../data/vector_store.json'),
        path.join(process.cwd(), 'netlify/functions/data/vector_store.json'),
        path.join(process.cwd(), 'data/vector_store.json'),
        path.join(process.cwd(), 'tmp/vector_store.json'),
        path.resolve('netlify/functions/data/vector_store.json')
      ];
      
      let vectorStorePath = '';
      let data = '';
      
      for (const possiblePath of possiblePaths) {
        try {
          if (fs.existsSync(possiblePath)) {
            vectorStorePath = possiblePath;
            data = fs.readFileSync(possiblePath, 'utf8');
            console.log(`Vector store loaded from: ${vectorStorePath}`);
            break;
          }
        } catch {
          // Continue to next path
          continue;
        }
      }
      
      if (!data) {
        throw new Error('Vector store not found in any expected location');
      }
      
      this.vectorStore = JSON.parse(data);
    } catch (error) {
      console.warn('Vector store not found or invalid, using empty store:', error);
      this.vectorStore = { documents: [] };
    }
  }
  
  // Generate embedding
  async generateEmbedding(text: string): Promise<number[]> {
    try {
      const response = await this.client.featureExtraction({
        model: EMBEDDING_MODEL,
        inputs: text
      });
      
      // Handle different response formats from HuggingFace
      if (Array.isArray(response)) {
        // If it's a 2D array, flatten it
        if (Array.isArray(response[0])) {
          return response[0] as number[];
        }
        return response as number[];
      }
      
      // If it's a single number, wrap it in an array
      return [response as number];
    } catch (error) {
      console.error('Error generating embedding:', error);
      throw error;
    }
  }
  
  // Cosine similarity with ml-matrix
  cosineSimilarity(vecA: number[], vecB: number[]): number {
    try {
      const matrixA = new Matrix([vecA]);
      const matrixB = new Matrix([vecB]);
      
      const dotProduct = matrixA.mmul(matrixB.transpose()).get(0, 0);
      const magnitudeA = Math.sqrt(matrixA.to1DArray().reduce((sum, val) => sum + val * val, 0));
      const magnitudeB = Math.sqrt(matrixB.to1DArray().reduce((sum, val) => sum + val * val, 0));
      
      if (magnitudeA === 0 || magnitudeB === 0) return 0;
      return dotProduct / (magnitudeA * magnitudeB);
    } catch (error) {
      console.error('Error calculating cosine similarity:', error);
      return 0;
    }
  }
  
  // Text chunking with compromise
  chunkText(text: string, chunkSize: number = CHUNK_SIZE): string[] {
    try {
      const doc = nlp(text);
      const sentences = doc.sentences().out('array');
      const chunks: string[] = [];
      let currentChunk = '';
      
      for (const sentence of sentences) {
        const trimmedSentence = sentence.trim();
        if (currentChunk.length + trimmedSentence.length < chunkSize) {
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
      console.error('Error chunking text:', error);
      // Fallback to simple splitting
      const words = text.split(/\s+/);
      const chunks: string[] = [];
      for (let i = 0; i < words.length; i += 100) {
        chunks.push(words.slice(i, i + 100).join(' '));
      }
      return chunks.filter(chunk => chunk.length > 10);
    }
  }
  
  // Search similar documents
  async searchSimilar(query: string, threshold: number = VECTOR_SIMILARITY_THRESHOLD): Promise<VectorDocument[]> {
    if (!VECTOR_STORE_ENABLED || !this.vectorStore || this.vectorStore.documents.length === 0) {
      return [];
    }
    
    try {
      const queryEmbedding = await this.generateEmbedding(query);
      const results: Array<{doc: VectorDocument, score: number}> = [];
      
      for (const doc of this.vectorStore.documents) {
        const score = this.cosineSimilarity(queryEmbedding, doc.embedding);
        if (score >= threshold) {
          results.push({ doc, score });
        }
      }
      
      results.sort((a, b) => b.score - a.score);
      console.log('Similarity scores:', results.map(r => r.score.toFixed(3)));
      return results.slice(0, VECTOR_MAX_RESULTS).map(r => r.doc);
    } catch (error) {
      console.error('Error searching similar documents:', error);
      return [];
    }
  }
  
  // Main RAG function
  async enhancePrompt(userMessage: string, basePrompt: string): Promise<string> {
    if (!VECTOR_STORE_ENABLED) {
      return basePrompt;
    }
    
    try {
      await this.loadVectorStore();
      const relevantDocs = await this.searchSimilar(userMessage);
      
      if (relevantDocs.length === 0) {
        return basePrompt;
      }
      
      const context = relevantDocs
        .map(doc => doc.content)
        .join('\n\n---\n\n');
      
      return `${basePrompt}\n\n## Relevant Context:\n${context}\n\nPlease use the above context to provide accurate and helpful responses.`;
      
    } catch (error) {
      console.warn('RAG enhancement failed, falling back to base prompt:', error);
      return basePrompt;
    }
  }
  
  // Check if vector store exists and has documents
  async vectorStoreExists(): Promise<boolean> {
    try {
      await this.loadVectorStore();
      return this.vectorStore !== null && this.vectorStore.documents.length > 0;
    } catch {
      return false;
    }
  }
}