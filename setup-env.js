#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const envTemplate = `# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Pinecone Configuration (Vector Database)
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment_here
PINECONE_INDEX_NAME=pdf-qa-embeddings

# Authentication
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000

# JWT Secret for API protection
JWT_SECRET=your_jwt_secret_here
`;

const envPath = path.join(process.cwd(), '.env.local');

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envTemplate);
  console.log('✅ Created .env.local file');
  console.log('📝 Please update the environment variables with your actual API keys');
  console.log('🔑 You can get your OpenAI API key from: https://platform.openai.com');
  console.log('🌲 You can get your Pinecone API key from: https://pinecone.io');
} else {
  console.log('⚠️  .env.local file already exists');
}

console.log('\n🚀 Next steps:');
console.log('1. Update .env.local with your API keys');
console.log('2. Create a Pinecone index named "pdf-qa-embeddings" with 1536 dimensions');
console.log('3. Run: npm run dev');
console.log('4. Open: http://localhost:3000');
console.log('5. Login with: demo@example.com / demo123');
