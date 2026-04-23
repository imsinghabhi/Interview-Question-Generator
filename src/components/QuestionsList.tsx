'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Download, Check } from 'lucide-react';
import { InterviewQuestion, GroupedQuestions } from '@/types';

interface QuestionsListProps {
    questions: InterviewQuestion[];
}

export default function QuestionsList({ questions }: QuestionsListProps) {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    // Group questions by category
    const groupedQuestions: GroupedQuestions = useMemo(() => {
        return questions.reduce((acc, question) => {
            if (!acc[question.category]) {
                acc[question.category] = [];
            }
            acc[question.category].push(question);
            return acc;
        }, {} as GroupedQuestions);
    }, [questions]);

    const categoryOrder = [
        'Fundamentals',
        'Experience-based',
        'System/Architecture',
        'Behavioral',
        'Bonus/Deep-dive',
    ];

    const handleCopy = async (question: InterviewQuestion) => {
        try {
            await navigator.clipboard.writeText(question.question);
            setCopiedId(question.id);
            setTimeout(() => setCopiedId(null), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleDownload = () => {
        let content = 'INTERVIEW QUESTIONS\n';
        content += '===================\n\n';

        categoryOrder.forEach((category) => {
            const categoryQuestions = groupedQuestions[category];
            if (categoryQuestions && categoryQuestions.length > 0) {
                content += `\n${category.toUpperCase()}\n`;
                content += '-'.repeat(category.length) + '\n\n';
                categoryQuestions.forEach((q, idx) => {
                    content += `${idx + 1}. ${q.question}\n\n`;
                });
            }
        });

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'interview-questions.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const getCategoryColor = (category: string) => {
        const colors: { [key: string]: string } = {
            'Fundamentals': 'bg-blue-100 text-blue-800 border-blue-200',
            'Experience-based': 'bg-green-100 text-green-800 border-green-200',
            'System/Architecture': 'bg-purple-100 text-purple-800 border-purple-200',
            'Behavioral': 'bg-orange-100 text-orange-800 border-orange-200',
            'Bonus/Deep-dive': 'bg-pink-100 text-pink-800 border-pink-200',
        };
        return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
        <div className="w-full space-y-6">
            {/* Header with download button */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        Generated Questions
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                        {questions.length} questions across {Object.keys(groupedQuestions).length} categories
                    </p>
                </div>
                <button
                    onClick={handleDownload}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                    <Download className="w-4 h-4" />
                    <span>Download as TXT</span>
                </button>
            </div>

            {/* Questions grouped by category */}
            <div className="space-y-6">
                {categoryOrder.map((category) => {
                    const categoryQuestions = groupedQuestions[category];
                    if (!categoryQuestions || categoryQuestions.length === 0) return null;

                    return (
                        <div key={category} className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getCategoryColor(category)}`}>
                                    {category}
                                </span>
                                <span className="text-sm text-gray-500">
                                    {categoryQuestions.length} {categoryQuestions.length === 1 ? 'question' : 'questions'}
                                </span>
                            </div>

                            <div className="space-y-2">
                                {categoryQuestions.map((question, idx) => (
                                    <div
                                        key={question.id}
                                        className="group p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all"
                                    >
                                        <div className="flex items-start justify-between space-x-4">
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-900">
                                                    <span className="text-gray-500 mr-2">{idx + 1}.</span>
                                                    {question.question}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => handleCopy(question)}
                                                className="flex-shrink-0 p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                                title="Copy question"
                                            >
                                                {copiedId === question.id ? (
                                                    <Check className="w-4 h-4 text-green-600" />
                                                ) : (
                                                    <Copy className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
