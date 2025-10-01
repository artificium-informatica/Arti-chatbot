// Simple verification test for RAG setup
import fs from 'fs';

console.log('🔍 Verifying RAG Implementation Setup...\n');

// Check if required packages are installed
try {
  const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
  
  console.log('📦 Dependencies Check:');
  const requiredDeps = ['ml-matrix', 'compromise', '@huggingface/inference'];
  
  for (const dep of requiredDeps) {
    if (packageJson.dependencies[dep]) {
      console.log(`   ✅ ${dep}: ${packageJson.dependencies[dep]}`);
    } else {
      console.log(`   ❌ ${dep}: Missing`);
    }
  }
} catch (error) {
  console.log('❌ Could not read package.json');
}

// Check if directories exist
const directories = [
  './netlify/functions/utils',
  './netlify/functions/data',
  './tools',
  './documents'
];

console.log('\n📁 Directory Structure:');
for (const dir of directories) {
  if (fs.existsSync(dir)) {
    console.log(`   ✅ ${dir}`);
  } else {
    console.log(`   ❌ ${dir} - Missing`);
  }
}

// Check if files exist
const files = [
  './netlify/functions/utils/ragUtils.ts',
  './tools/prepare_vectors.js',
  './netlify/functions/chat.ts'
];

console.log('\n📄 Required Files:');
for (const file of files) {
  if (fs.existsSync(file)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - Missing`);
  }
}

// Check documents directory
console.log('\n📚 Documents:');
try {
  const docs = fs.readdirSync('./documents').filter(f => f.endsWith('.txt'));
  if (docs.length > 0) {
    console.log(`   ✅ Found ${docs.length} text file(s):`);
    docs.forEach(doc => console.log(`      - ${doc}`));
  } else {
    console.log('   ⚠️  No .txt files found in documents directory');
  }
} catch (error) {
  console.log('   ❌ Could not read documents directory');
}

// Check environment setup
console.log('\n🔐 Environment Setup:');
if (fs.existsSync('.env.local')) {
  console.log('   ✅ .env.local file exists');
} else {
  console.log('   ⚠️  .env.local file not found');
  console.log('   📝 Create .env.local with: HUGGINGFACE_API_KEY=your_key_here');
}

console.log('\n🚀 Next Steps:');
console.log('1. If .env.local is missing, create it with your HUGGINGFACE_API_KEY');
console.log('2. Run: node tools/prepare_vectors.js');
console.log('3. Start development server: npm run dev:netlify');
console.log('4. Test the AI-powered Virtual Assistant with questions about your documents');
console.log('\n✨ RAG setup verification complete!');