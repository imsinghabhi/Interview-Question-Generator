import { GenerateQuestionsRequest, GenerateQuestionsResponse } from '@/types';

export class GeminiClient {
    private static readonly API_ENDPOINT = '/api/generate-questions';

    /**
     * Generate interview questions from resume text
     */
    static async generateQuestions(
        resumeText: string
    ): Promise<GenerateQuestionsResponse> {
        try {
            const response = await fetch(this.API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    resumeText,
                } as GenerateQuestionsRequest),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(
                    errorData.error || `API request failed with status ${response.status}`
                );
            }

            const data: GenerateQuestionsResponse = await response.json();

            if (!data.questions || data.questions.length === 0) {
                throw new Error('No questions were generated');
            }

            return data;
        } catch (error) {
            if (error instanceof Error) {
                return {
                    questions: [],
                    error: error.message,
                };
            }
            return {
                questions: [],
                error: 'An unexpected error occurred',
            };
        }
    }
}
