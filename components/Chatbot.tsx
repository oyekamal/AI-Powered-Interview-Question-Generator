import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { startChatWithCV } from '../services/geminiService';
import type { ChatMessage } from '../types';
import type { Chat } from '@google/genai';


interface ChatbotProps {
    isOpen: boolean;
    onClose: () => void;
    cvText: string;
}

// FIX: Export the Chatbot component to make it available for import.
export const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose, cvText }) => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (cvText) {
            const newChat = startChatWithCV(cvText);
            setChat(newChat);
            setMessages([
                { role: 'model', content: "Hello! I'm ready to answer your questions about this candidate's CV. What would you like to know?" }
            ]);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cvText]);
    
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);
    

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading || !chat) return;

        const newUserMessage: ChatMessage = { role: 'user', content: userInput };
        setMessages(prev => [...prev, newUserMessage]);
        setUserInput('');
        setIsLoading(true);

        try {
            // FIX: The sendMessage method expects an object with a 'message' property.
            const response = await chat.sendMessage({ message: userInput });
            const modelMessage: ChatMessage = { role: 'model', content: response.text };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: ChatMessage = { role: 'model', content: "Sorry, I encountered an error. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center" onClick={onClose}>
            <div 
                className="fixed bottom-0 right-0 m-0 sm:m-6 h-full w-full sm:h-[80vh] sm:max-h-[700px] sm:w-[400px] bg-slate-800 rounded-lg shadow-2xl flex flex-col transform transition-transform duration-300"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
                    <h2 className="text-lg font-bold text-brand-secondary">Chat about CV</h2>
                    <button onClick={onClose} className="text-brand-muted hover:text-white">&times;</button>
                </header>
                
                <div className="flex-grow p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-brand-secondary text-white' : 'bg-slate-700 text-brand-light'}`}>
                                    <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-700 text-brand-light p-3 rounded-lg">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-brand-muted rounded-full animate-pulse-fast"></div>
                                        <div className="w-2 h-2 bg-brand-muted rounded-full animate-pulse-fast delay-75"></div>
                                        <div className="w-2 h-2 bg-brand-muted rounded-full animate-pulse-fast delay-150"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-4 border-t border-slate-700 flex-shrink-0">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            placeholder="Ask a question..."
                            className="w-full p-2 bg-brand-dark border border-slate-600 rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none transition text-brand-text"
                            disabled={isLoading}
                        />
                        <button type="submit" disabled={isLoading || !userInput.trim()} className="bg-brand-secondary text-white p-2 rounded-md hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
