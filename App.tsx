import React, { useState, useCallback } from 'react';
import { CVInput } from './components/CVInput';
import { EvaluationFrameworkDisplay } from './components/EvaluationFrameworkDisplay';
import { QuestionList } from './components/QuestionList';
import { Chatbot } from './components/Chatbot';
import { generateInterviewQuestions } from './services/geminiService';
import { EVALUATION_FRAMEWORK } from './constants';
import type { GeneratedQuestions } from './types';

const App: React.FC = () => {
  const [cvText, setCvText] = useState<string>('');
  const [questions, setQuestions] = useState<GeneratedQuestions | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  const handleGenerateQuestions = useCallback(async () => {
    if (!cvText.trim()) {
      setError('CV text cannot be empty.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setQuestions(null);

    try {
      const generatedQuestions = await generateInterviewQuestions(cvText, EVALUATION_FRAMEWORK);
      setQuestions(generatedQuestions);
    } catch (e) {
      console.error(e);
      setError('Failed to generate questions. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [cvText]);
  
  const ChatIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-brand-dark font-sans">
      <header className="bg-slate-900/70 backdrop-blur-sm shadow-lg sticky top-0 z-10 no-print">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-center text-brand-secondary">
            AI-Powered Interview Question Generator
          </h1>
          <p className="text-center text-brand-muted mt-1">
            Generate targeted questions from a CV and evaluation framework.
          </p>
        </div>
      </header>
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lg:col-span-1 space-y-6 no-print">
          <CVInput 
            cvText={cvText} 
            setCvText={setCvText}
            onGenerate={handleGenerateQuestions}
            isLoading={isLoading}
          />
          <EvaluationFrameworkDisplay />
        </div>

        <div className="lg:col-span-1">
          <QuestionList 
            questions={questions}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>

      {cvText && (
        <>
          <button
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-6 right-6 bg-brand-secondary text-white p-4 rounded-full shadow-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-blue-400 transition-transform transform hover:scale-110 no-print"
            aria-label="Open CV Chat"
          >
            <ChatIcon />
          </button>
          <Chatbot 
            isOpen={isChatOpen} 
            onClose={() => setIsChatOpen(false)} 
            cvText={cvText}
          />
        </>
      )}

    </div>
  );
};

export default App;