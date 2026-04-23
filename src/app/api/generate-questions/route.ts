import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import { PromptBuilder } from '@/utils/promptBuilder';
import { GenerateQuestionsRequest, InterviewQuestion } from '@/types';

export async function POST(request: NextRequest) {
    try {
        // Get API key from environment
        const apiKey = process.env.GOOGLE_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'Google API key not configured' },
                { status: 500 }
            );
        }

        // Parse request body
        const body: GenerateQuestionsRequest = await request.json();
        const { resumeText } = body;

        if (!resumeText || resumeText.trim().length === 0) {
            return NextResponse.json(
                { error: 'Resume text is required' },
                { status: 400 }
            );
        }

        // Initialize Gemini AI
        const genAI = new GoogleGenerativeAI(apiKey);
        // Use gemini-2.0-flash as verified available for this key
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        // Build prompt
        const prompt = PromptBuilder.buildPrompt(resumeText);

        // Implement retry logic with exponential backoff
        let lastError;
        const maxRetries = 3;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                // Generate content
                const result = await model.generateContent(prompt);
                const response = await result.response;
                const text = response.text();

                // Parse JSON response
                let questions: InterviewQuestion[];
                try {
                    // Extract JSON from response (handle markdown code blocks)
                    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) ||
                        text.match(/\{[\s\S]*\}/);

                    if (!jsonMatch) {
                        throw new Error('No JSON found in response');
                    }

                    const jsonText = jsonMatch[1] || jsonMatch[0];
                    const parsed = JSON.parse(jsonText);
                    questions = parsed.questions;

                    if (!Array.isArray(questions) || questions.length === 0) {
                        throw new Error('Invalid questions format');
                    }

                    // If successful, return immediately
                    return NextResponse.json({ questions });

                } catch (parseError) {
                    console.error('Failed to parse AI response:', parseError);
                    // For parse errors, we might want to retry as the AI might output better JSON next time
                    throw new Error('Failed to parse AI response');
                }
            } catch (error) {
                console.error(`Attempt ${attempt} failed:`, error);
                lastError = error;

                // If it's the last attempt, don't wait
                if (attempt === maxRetries) break;

                // Wait before retrying (exponential backoff: 1s, 2s, 4s)
                const delay = 1000 * Math.pow(2, attempt - 1);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }

        // If all retries failed
        if (lastError instanceof Error) {
            return NextResponse.json(
                { error: `Failed after ${maxRetries} attempts: ${lastError.message}` },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: 'An unexpected error occurred during generation' },
            { status: 500 }
        );
    } catch (error) {
        console.error('Error generating questions:', error);

        if (error instanceof Error) {
            return NextResponse.json(
                { error: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: 'An unexpected error occurred' },
            { status: 500 }
        );
    }
}
