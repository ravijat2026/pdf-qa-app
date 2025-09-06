import { NextRequest, NextResponse } from 'next/server';
import { withAuth, AuthUser } from '@/lib/auth';
import { generateEmbeddings, generateAnswer } from '@/lib/openai';
import { searchSimilarChunks } from '@/lib/vector-db';

export const POST = withAuth(async (req: NextRequest, user: AuthUser) => {
  try {
    const { question } = await req.json();

    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    if (question.length > 1000) {
      return NextResponse.json({ error: 'Question is too long' }, { status: 400 });
    }

    // Generate embedding for the question
    const questionEmbedding = await generateEmbeddings([question.trim()]);
    
    // Search for similar chunks
    const similarChunks = await searchSimilarChunks(
      questionEmbedding[0],
      user.id,
      5
    );

    if (similarChunks.length === 0) {
      return NextResponse.json({
        answer: "I don't have any relevant information to answer your question. Please upload a PDF document first.",
        sources: [],
      });
    }

    // Generate answer using RAG
    const contextChunks = similarChunks.map(chunk => chunk.text);
    const answer = await generateAnswer(question, contextChunks);

    // Prepare sources
    const sources = similarChunks.map(chunk => ({
      text: chunk.text.substring(0, 200) + '...',
      source: chunk.metadata.source,
      chunkIndex: chunk.metadata.chunkIndex,
    }));

    return NextResponse.json({
      answer,
      sources,
      question: question.trim(),
    });
  } catch (error) {
    console.error('Ask error:', error);
    return NextResponse.json(
      { error: 'Failed to process question' },
      { status: 500 }
    );
  }
});
