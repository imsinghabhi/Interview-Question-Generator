import mammoth from 'mammoth';
import { ParsedResume } from '@/types';

export class ResumeParser {
    /**
     * Parse a resume file and extract text content
     */
    static async parseFile(file: File): Promise<ParsedResume> {
        const fileType = file.type;
        const fileName = file.name;

        try {
            let text = '';

            if (fileType === 'application/pdf') {
                text = await this.parsePDF(file);
            } else if (
                fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
                fileType === 'application/msword'
            ) {
                text = await this.parseDOCX(file);
            } else if (fileType === 'text/plain') {
                text = await this.parseTXT(file);
            } else {
                throw new Error('Unsupported file type. Please upload PDF, DOCX, or TXT files.');
            }

            if (!text.trim()) {
                throw new Error('No text content found in the file.');
            }

            return {
                text: text.trim(),
                fileName,
                fileType,
            };
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to parse resume: ${error.message}`);
            }
            throw new Error('Failed to parse resume: Unknown error');
        }
    }

    /**
     * Parse PDF file using PDF.js
     */
    private static async parsePDF(file: File): Promise<string> {
        // Dynamic import to avoid server-side rendering issues
        const pdfjsLib = await import('pdfjs-dist');

        // Use local worker file from public directory
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs';

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items
                .map((item: any) => item.str)
                .join(' ');
            fullText += pageText + '\n';
        }

        return fullText;
    }

    /**
     * Parse DOCX file using mammoth
     */
    private static async parseDOCX(file: File): Promise<string> {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value;
    }

    /**
     * Parse plain text file
     */
    private static async parseTXT(file: File): Promise<string> {
        return await file.text();
    }

    /**
     * Validate file before parsing
     */
    static validateFile(file: File): { valid: boolean; error?: string } {
        const maxSize = 10 * 1024 * 1024; // 10MB
        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/msword',
            'text/plain',
        ];

        if (file.size > maxSize) {
            return { valid: false, error: 'File size must be less than 10MB' };
        }

        if (!allowedTypes.includes(file.type)) {
            return { valid: false, error: 'Only PDF, DOCX, and TXT files are supported' };
        }

        return { valid: true };
    }
}
