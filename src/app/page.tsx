'use client';

import React, { useState } from 'react';
import { Sparkles, Github } from 'lucide-react';
import FileUploader from '@/components/FileUploader';
import QuestionsList from '@/components/QuestionsList';
import LoadingState from '@/components/LoadingState';
import { GeminiClient } from '@/utils/geminiClient';
import { InterviewQuestion } from '@/types';

export default function Home() {
    const [isLoading, setIsLoading] = useState(false);
    const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleFileProcessed = async (resumeText: string, fileName: string) => {
        setIsLoading(true);
        setError(null);
        setQuestions([]);

        try {
            const response = await GeminiClient.generateQuestions(resumeText);

            if (response.error) {
                setError(response.error);
            } else {
                setQuestions(response.questions);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                                    Interview Question Generator
                                </h1>
                                <p className="text-sm text-gray-600">
                                    AI-powered questions tailored to your resume
                                </p>
                            </div>
                        </div>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="space-y-8">
                    {/* Hero Section */}
                    {!isLoading && questions.length === 0 && (
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-4xl font-bold text-gray-900">
                                Prepare for Your Next Interview
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Upload your resume and get 20 personalized interview questions
                                across 5 categories, powered by Google Gemini AI
                            </p>
                        </div>
                    )}

                    {/* File Uploader */}
                    {!isLoading && questions.length === 0 && (
                        <div className="max-w-2xl mx-auto">
                            <FileUploader
                                onFileProcessed={handleFileProcessed}
                                isLoading={isLoading}
                            />
                        </div>
                    )}

                    {/* Loading State */}
                    {isLoading && <LoadingState />}

                    {/* Error Message */}
                    {error && !isLoading && (
                        <div className="max-w-2xl mx-auto">
                            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-red-900 mb-2">
                                    Error Generating Questions
                                </h3>
                                <p className="text-sm text-red-700 mb-4">{error}</p>
                                <button
                                    onClick={() => {
                                        setError(null);
                                        setQuestions([]);
                                    }}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Questions List */}
                    {questions.length > 0 && !isLoading && (
                        <div className="space-y-6">
                            <QuestionsList questions={questions} />

                            {/* Upload Another Button */}
                            <div className="flex justify-center pt-8">
                                <button
                                    onClick={() => {
                                        setQuestions([]);
                                        setError(null);
                                    }}
                                    className="px-6 py-3 bg-white border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium"
                                >
                                    Upload Another Resume
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-200 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="text-center text-sm text-gray-600">
                        <p>
                            Powered by{' '}
                            <span className="font-semibold text-primary-600">Google Gemini AI</span>
                        </p>
                        <p className="mt-2">
                            Built with Next.js, TypeScript, and Tailwind CSS
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
