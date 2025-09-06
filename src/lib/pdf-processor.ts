import pdf from 'pdf-parse';
import { chunkText } from './openai';

export interface ProcessedPDF {
  text: string;
  chunks: string[];
  metadata: {
    pages: number;
    title?: string;
    author?: string;
    subject?: string;
  };
}

export async function processPDF(buffer: Buffer): Promise<ProcessedPDF> {
  try {
    const data = await pdf(buffer);
    
    const text = data.text;
    const chunks = chunkText(text, 1000, 200);
    
    return {
      text,
      chunks,
      metadata: {
        pages: data.numpages,
        title: data.info?.Title,
        author: data.info?.Author,
        subject: data.info?.Subject,
      },
    };
  } catch (error) {
    console.error('Error processing PDF:', error);
    throw new Error('Failed to process PDF file');
  }
}

export function generateChunkId(index: number): string {
  return `chunk_${index}`;
}
