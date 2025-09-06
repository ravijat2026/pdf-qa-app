import { NextRequest, NextResponse } from 'next/server';
import { withAuth, AuthUser } from '@/lib/auth';
import { processPDF, generateChunkId } from '@/lib/pdf-processor';
import { generateEmbeddings } from '@/lib/openai';
import { storeEmbeddings, DocumentChunk } from '@/lib/vector-db';

export const POST = withAuth(async (req: NextRequest, user: AuthUser) => {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'File must be a PDF' }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      return NextResponse.json({ error: 'File size must be less than 10MB' }, { status: 400 });
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Process PDF
    const processedPDF = await processPDF(buffer);

    // Generate embeddings for chunks
    const embeddings = await generateEmbeddings(processedPDF.chunks);

    // Create document chunks
    const documentChunks: DocumentChunk[] = processedPDF.chunks.map((chunk, index) => ({
      id: generateChunkId(index),
      text: chunk,
      metadata: {
        source: file.name,
        chunkIndex: index,
        totalChunks: processedPDF.chunks.length,
      },
    }));

    // Store embeddings in vector database
    await storeEmbeddings(documentChunks, embeddings, user.id);

    return NextResponse.json({
      success: true,
      message: 'PDF processed and stored successfully',
      metadata: {
        filename: file.name,
        chunks: processedPDF.chunks.length,
        pages: processedPDF.metadata.pages,
        title: processedPDF.metadata.title,
      },
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process PDF' },
      { status: 500 }
    );
  }
});
