# PDF Q&A Application

A Next.js application that allows users to upload PDF documents and ask questions about their content using AI-powered retrieval (RAG - Retrieval Augmented Generation).

## Features

- **PDF Upload**: Upload PDF files and extract text content
- **Vector Embeddings**: Generate embeddings using OpenAI API
- **Vector Database**: Store embeddings in Pinecone for similarity search
- **Question Answering**: Ask questions and get answers based on PDF content
- **Authentication**: Protected API routes with JWT authentication
- **Modern UI**: Clean, responsive interface built with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: OpenAI API (GPT-3.5-turbo, text-embedding-3-small)
- **Vector Database**: Pinecone
- **PDF Processing**: pdf-parse
- **Authentication**: JWT tokens

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd pdf-qa-app
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# OpenAI Configuration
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
```

### 3. Set Up Pinecone

1. Create a Pinecone account at [pinecone.io](https://pinecone.io)
2. Create a new index with:
   - Name: `pdf-qa-embeddings`
   - Dimensions: `1536` (for OpenAI text-embedding-3-small)
   - Metric: `cosine`

### 4. Get API Keys

- **OpenAI**: Get your API key from [platform.openai.com](https://platform.openai.com)
- **Pinecone**: Get your API key and environment from your Pinecone dashboard

### 5. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Usage

### Demo Login
- Email: `demo@example.com`
- Password: `demo123`

### How to Use

1. **Login**: Use the demo credentials to access the application
2. **Upload PDF**: Drag and drop or browse to upload a PDF file (max 10MB)
3. **Ask Questions**: Once uploaded, ask questions about the PDF content
4. **Get Answers**: Receive AI-generated answers with source references

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Protected Routes (require JWT token)
- `POST /api/upload` - Upload and process PDF
- `POST /api/ask` - Ask questions about uploaded PDFs

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/login/route.ts
│   │   ├── upload/route.ts
│   │   └── ask/route.ts
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── LoginForm.tsx
│   ├── PDFUploader.tsx
│   └── QuestionInterface.tsx
└── lib/
    ├── auth.ts
    ├── config.ts
    ├── openai.ts
    ├── pdf-processor.ts
    └── vector-db.ts
```

## Security Features

- JWT-based authentication
- Protected API routes
- File type and size validation
- Input sanitization and validation
- Error handling and logging

## Limitations

- Demo authentication (implement proper user management for production)
- 10MB file size limit
- Single user demo (no multi-tenancy)
- Basic error handling

## Production Considerations

For production deployment, consider:

1. **Database**: Implement proper user management with a database
2. **File Storage**: Use cloud storage (AWS S3, etc.) for PDF files
3. **Rate Limiting**: Implement API rate limiting
4. **Monitoring**: Add logging and monitoring
5. **Security**: Implement proper authentication and authorization
6. **Scalability**: Consider serverless deployment options

## License

MIT License
