
import React, { useCallback } from 'react';

interface CVInputProps {
  cvText: string;
  setCvText: (text: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const CVInput: React.FC<CVInputProps> = ({ cvText, setCvText, onGenerate, isLoading }) => {

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setCvText(text);
      };
      reader.readAsText(file);
    }
  };
  
  const handleUploadClick = () => {
    document.getElementById('file-upload')?.click();
  };

  return (
    <div className="bg-slate-800 rounded-lg shadow-xl p-6">
      <h2 className="text-xl font-semibold text-brand-secondary mb-4">1. Provide Candidate's CV</h2>
      <div className="space-y-4">
        <textarea
          value={cvText}
          onChange={(e) => setCvText(e.target.value)}
          placeholder="Paste the candidate's CV text here..."
          className="w-full h-64 p-3 bg-brand-dark border border-slate-700 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none transition resize-y text-brand-text"
        />
        <div className="flex flex-col sm:flex-row items-center gap-4">
            <input
                type="file"
                id="file-upload"
                accept=".txt,.md"
                onChange={handleFileChange}
                className="hidden"
            />
            <button
                type="button"
                onClick={handleUploadClick}
                className="w-full sm:w-auto flex-shrink-0 px-4 py-2 bg-slate-700 text-brand-light rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500 transition"
            >
                Upload CV File (.txt, .md)
            </button>
            <button
                onClick={onGenerate}
                disabled={isLoading || !cvText}
                className="w-full sm:w-auto flex-grow px-6 py-2 bg-brand-secondary text-white font-bold rounded-md hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : 'Generate Questions'}
            </button>
        </div>
      </div>
    </div>
  );
};
