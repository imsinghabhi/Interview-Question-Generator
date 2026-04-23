import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Interview Question Generator | AI-Powered Resume Analysis',
    description: 'Upload your resume and get personalized interview questions powered by Google Gemini AI',
    keywords: ['interview', 'resume', 'AI', 'questions', 'job preparation'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
