import { Pinecone } from '@pinecone-database/pinecone';
import { config } from './config';

let pinecone: Pinecone | null = null;

export async function getPineconeClient(): Promise<Pinecone> {
  if (!pinecone) {
    pinecone = new Pinecone({
      apiKey: config.pinecone.apiKey,
    });
  }
  return pinecone;
}

export async function getIndex() {
  const client = await getPineconeClient();
  return client.index(config.pinecone.indexName);
}

export interface DocumentChunk {
  id: string;
  text: string;
  metadata: {
    source: string;
    chunkIndex: number;
    totalChunks: number;
  };
}

export async function storeEmbeddings(
  chunks: DocumentChunk[],
  embeddings: number[][],
  userId: string
): Promise<void> {
  const index = await getIndex();
  
  const vectors = chunks.map((chunk, i) => ({
    id: `${userId}_${chunk.id}`,
    values: embeddings[i],
    metadata: {
      ...chunk.metadata,
      userId,
      text: chunk.text,
    },
  }));

  await index.upsert(vectors);
}

export async function searchSimilarChunks(
  queryEmbedding: number[],
  userId: string,
  topK: number = 5
): Promise<DocumentChunk[]> {
  const index = await getIndex();
  
  const searchResponse = await index.query({
    vector: queryEmbedding,
    topK,
    filter: { userId },
    includeMetadata: true,
  });

  return searchResponse.matches?.map(match => ({
    id: match.id?.replace(`${userId}_`, '') || '',
    text: match.metadata?.text as string || '',
    metadata: {
      source: match.metadata?.source as string || '',
      chunkIndex: match.metadata?.chunkIndex as number || 0,
      totalChunks: match.metadata?.totalChunks as number || 0,
    },
  })) || [];
}
