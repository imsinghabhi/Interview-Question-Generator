'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState() {
    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                <div className="flex flex-col items-center justify-center space-y-6">
                    <div className="relative">
                        <Loader2 className="w-16 h-16 text-primary-600 animate-spin" />
                        <div className="absolute inset-0 w-16 h-16 border-4 border-primary-200 rounded-full animate-pulse"></div>
                    </div>

                    <div className="text-center space-y-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                            Analyzing Your Resume
                        </h3>
                        <p className="text-sm text-gray-600">
                            Our AI is crafting personalized interview questions...
                        </p>
                    </div>

                    <div className="w-full max-w-md space-y-2">
                        <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
                            <p className="text-xs text-gray-500">Extracting key skills and experiences</p>
                        </div>
                        <div className="flex items-center space-x-3 animation-delay-200">
                            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <p className="text-xs text-gray-500">Identifying relevant technical domains</p>
                        </div>
                        <div className="flex items-center space-x-3 animation-delay-400">
                            <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            <p className="text-xs text-gray-500">Generating tailored questions</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
