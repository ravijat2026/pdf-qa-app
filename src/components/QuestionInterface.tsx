'use client';

import { useState } from 'react';

interface QuestionInterfaceProps {
  token: string;
}

interface Answer {
  answer: string;
  sources: Array<{
    text: string;
    source: string;
    chunkIndex: number;
  }>;
  question: string;
}

export function QuestionInterface({ token }: QuestionInterfaceProps) {
  const [question, setQuestion] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isAsking) return;

    setIsAsking(true);
    setError(null);
    setAnswer(null);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ question: question.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        setAnswer(data);
      } else {
        setError(data.error || 'Failed to get answer. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsAsking(false);
    }
  };

  const handleClear = () => {
    setQuestion('');
    setAnswer(null);
    setError(null);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
            Ask a question about your PDF
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What is the main topic of the document?"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            rows={3}
            maxLength={1000}
          />
          <p className="text-xs text-gray-500 mt-1">
            {question.length}/1000 characters
          </p>
        </div>

        <div className="flex space-x-3">
          <button
            type="submit"
            disabled={!question.trim() || isAsking}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            {isAsking ? 'Asking...' : 'Ask Question'}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {answer && (
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Question:</h3>
            <p className="text-gray-900">{answer.question}</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-blue-700 mb-2">Answer:</h3>
            <p className="text-blue-900 whitespace-pre-wrap">{answer.answer}</p>
          </div>

          {answer.sources.length > 0 && (
            <div className="bg-yellow-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-yellow-700 mb-2">Sources:</h3>
              <div className="space-y-2">
                {answer.sources.map((source, index) => (
                  <div key={index} className="text-sm">
                    <p className="text-yellow-800 font-medium">
                      From: {source.source} (Chunk {source.chunkIndex + 1})
                    </p>
                    <p className="text-yellow-700 mt-1">{source.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
