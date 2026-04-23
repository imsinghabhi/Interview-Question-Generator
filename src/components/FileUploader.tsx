'use client';

import React, { useState } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { ResumeParser } from '@/utils/resumeParser';

interface FileUploaderProps {
    onFileProcessed: (text: string, fileName: string) => void;
    isLoading: boolean;
}

export default function FileUploader({ onFileProcessed, isLoading }: FileUploaderProps) {
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFile = async (file: File) => {
        setError(null);
        setFileName(null);

        // Validate file
        const validation = ResumeParser.validateFile(file);
        if (!validation.valid) {
            setError(validation.error || 'Invalid file');
            return;
        }

        try {
            setFileName(file.name);
            const parsed = await ResumeParser.parseFile(file);
            onFileProcessed(parsed.text, parsed.fileName);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to parse file');
            setFileName(null);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    return (
        <div className="w-full">
            <form
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className="relative"
            >
                <input
                    type="file"
                    id="file-upload"
                    accept=".pdf,.docx,.doc,.txt"
                    onChange={handleChange}
                    disabled={isLoading}
                    className="hidden"
                />
                <label
                    htmlFor="file-upload"
                    className={`
            flex flex-col items-center justify-center
            w-full h-64 px-4 py-8
            border-2 border-dashed rounded-xl
            cursor-pointer transition-all duration-200
            ${dragActive
                            ? 'border-primary-500 bg-primary-50 scale-105'
                            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
                        }
            ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
                >
                    <div className="flex flex-col items-center justify-center space-y-4">
                        {fileName ? (
                            <>
                                <FileText className="w-16 h-16 text-primary-500" />
                                <div className="text-center">
                                    <p className="text-sm font-medium text-gray-700">{fileName}</p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {isLoading ? 'Processing...' : 'File uploaded successfully'}
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                <Upload className="w-16 h-16 text-gray-400" />
                                <div className="text-center">
                                    <p className="text-lg font-semibold text-gray-700">
                                        Drop your resume here
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        or click to browse
                                    </p>
                                </div>
                                <p className="text-xs text-gray-400">
                                    Supports PDF, DOCX, and TXT (max 10MB)
                                </p>
                            </>
                        )}
                    </div>
                </label>
            </form>

            {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-red-800">Error</p>
                        <p className="text-sm text-red-600 mt-1">{error}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
