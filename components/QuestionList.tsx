import React, { useMemo } from 'react';
import { EVALUATION_FRAMEWORK } from '../constants';
import type { InterviewQuestion, GeneratedQuestions } from '../types';

interface QuestionListProps {
  questions: GeneratedQuestions | null;
  isLoading: boolean;
  error: string | null;
}

const getCategoryColor = (categoryTitle: string): string => {
  const category = Object.values(EVALUATION_FRAMEWORK).find(c => c.title === categoryTitle);
  return category ? category.color : 'border-gray-500';
};

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-slate-800 rounded-lg p-4 animate-pulse">
                <div className="h-4 bg-slate-700 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                    <div className="h-3 bg-slate-700 rounded w-full"></div>
                    <div className="h-3 bg-slate-700 rounded w-5/6"></div>
                    <div className="h-2 bg-slate-700 rounded w-1/4 mt-2"></div>
                </div>
            </div>
        ))}
    </div>
);

const BehavioralQuestionSection: React.FC<{ questions: InterviewQuestion[] }> = ({ questions }) => {
  const groupedQuestions = useMemo(() => {
    return questions.reduce((acc, q) => {
      (acc[q.category] = acc[q.category] || []).push(q);
      return acc;
    }, {} as Record<string, InterviewQuestion[]>);
  }, [questions]);
  
  const orderedCategories = Object.keys(EVALUATION_FRAMEWORK).map(key => EVALUATION_FRAMEWORK[key].title);
  
  const displayCategories = orderedCategories.filter(cat => groupedQuestions[cat] && groupedQuestions[cat].length > 0);

  return (
    <div className="space-y-6">
      {displayCategories.map(category => (
        <div key={category}>
          <h3 className={`text-lg font-semibold mb-2 pl-2 border-l-4 ${getCategoryColor(category)}`}>
            {category}
          </h3>
          <div className="space-y-4">
            {groupedQuestions[category].map((q, index) => (
              <div key={index} className="bg-slate-800 p-4 rounded-lg shadow">
                <p className="text-brand-text font-medium">{q.question}</p>
                <p className="text-sm text-brand-muted mt-2 border-l-2 border-slate-600 pl-2 italic">
                  Based on: "{q.cv_context}"
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};


export const QuestionList: React.FC<QuestionListProps> = ({ questions, isLoading, error }) => {
  const { 
    backendQuestions = [], 
    frontendQuestions = [], 
    technicalQuestions = [], 
    codingChallenges = [] 
  } = questions || {};

  const hasBackendQuestions = backendQuestions.length > 0;
  const hasFrontendQuestions = frontendQuestions.length > 0;
  const hasTechnicalQuestions = technicalQuestions.length > 0;
  const hasCodingChallenges = codingChallenges.length > 0;
  const hasAnyQuestions = hasBackendQuestions || hasFrontendQuestions || hasTechnicalQuestions || hasCodingChallenges;

  const handleDownload = () => {
    window.print();
  };


  return (
    <div className="bg-slate-900/50 rounded-lg shadow-xl p-6 min-h-[400px] print-area">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-brand-secondary">3. Generated Interview Plan</h2>
        {hasAnyQuestions && !isLoading && (
          <button
            onClick={handleDownload}
            className="no-print flex items-center px-4 py-2 bg-slate-700 text-brand-light text-sm rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PDF
          </button>
        )}
      </div>
      
      {isLoading && <LoadingSkeleton />}
      
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-md" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {!isLoading && !error && !questions && (
         <div className="flex flex-col items-center justify-center h-full text-center text-brand-muted py-16">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            <p className="text-lg">Your generated interview plan will appear here.</p>
            <p className="text-sm">Provide a CV and click "Generate Questions" to start.</p>
        </div>
      )}

      {!isLoading && !error && questions && !hasAnyQuestions && (
         <div className="flex flex-col items-center justify-center h-full text-center text-brand-muted py-16">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 10l.01.01" />
            </svg>
            <p className="text-lg">No questions could be generated.</p>
            <p className="text-sm">Could not find enough relevant information in the CV.</p>
        </div>
      )}

      {!isLoading && hasAnyQuestions && (
        <div className="space-y-10">
            {hasTechnicalQuestions && (
                <section>
                    <h2 className="text-2xl font-bold text-brand-light mb-4 border-b-2 border-slate-700 pb-2">
                        Technical Questions
                    </h2>
                    <div className="space-y-4">
                      {technicalQuestions.map((q, index) => (
                        <div key={index} className="bg-slate-800 p-4 rounded-lg shadow">
                           <p className="text-brand-text font-medium">{q.question}</p>
                           <details className="mt-2 text-sm">
                             <summary className="cursor-pointer text-brand-secondary hover:text-blue-400">View Answer</summary>
                             <div className="mt-2 pt-2 border-t border-slate-700 text-brand-muted prose prose-sm prose-invert max-w-none">
                                <p>{q.answer}</p>
                             </div>
                           </details>
                        </div>
                      ))}
                    </div>
                </section>
            )}

            {hasCodingChallenges && (
                 <section>
                    <h2 className="text-2xl font-bold text-brand-light mb-4 border-b-2 border-slate-700 pb-2">
                        Coding Challenges
                    </h2>
                    <div className="space-y-4">
                      {codingChallenges.map((c, index) => (
                        <div key={index} className="bg-slate-800 p-4 rounded-lg shadow">
                           <h3 className="text-brand-text font-semibold">{c.title}</h3>
                           <p className="text-brand-muted mt-2 text-sm" style={{ whiteSpace: 'pre-wrap' }}>{c.description}</p>
                        </div>
                      ))}
                    </div>
                </section>
            )}

            {hasBackendQuestions && (
                <section>
                    <h2 className="text-2xl font-bold text-brand-light mb-4 border-b-2 border-slate-700 pb-2">
                        Behavioral Questions: Backend (Django Focus)
                    </h2>
                    <BehavioralQuestionSection questions={backendQuestions} />
                </section>
            )}

            {hasFrontendQuestions && (
                <section>
                    <h2 className="text-2xl font-bold text-brand-light mb-4 border-b-2 border-slate-700 pb-2">
                        Behavioral Questions: Frontend (React Focus)
                    </h2>
                    <BehavioralQuestionSection questions={frontendQuestions} />
                </section>
            )}
        </div>
      )}
    </div>
  );
};