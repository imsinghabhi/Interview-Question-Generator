import { QuestionCategory } from '@/types';

export class PromptBuilder {
    /**
     * Build a comprehensive prompt for generating interview questions
     */
    static buildPrompt(resumeText: string): string {
        const systemPrompt = this.getSystemPrompt();
        const userPrompt = this.getUserPrompt(resumeText);

        return `${systemPrompt}\n\n${userPrompt}`;
    }

    /**
     * System prompt with instructions for the AI
     */
    private static getSystemPrompt(): string {
        return `You are an expert technical interviewer and recruiter. Your task is to analyze a candidate's resume and generate exactly 20 relevant, insightful interview questions.

CRITICAL INSTRUCTIONS:
1. Generate EXACTLY 20 questions total
2. Distribute questions across these 5 categories:
   - Fundamentals (4 questions): Core technical concepts, programming basics
   - Experience-based (5 questions): Past projects, achievements, specific experiences
   - System/Architecture (4 questions): Design thinking, scalability, architecture
   - Behavioral (4 questions): Teamwork, problem-solving, soft skills
   - Bonus/Deep-dive (3 questions): Advanced topics, edge cases, thought experiments

3. Questions must be:
   - Specific to the candidate's background
   - Open-ended and thought-provoking
   - Relevant to their stated skills and experience
   - Progressive in difficulty within each category

4. Output format MUST be valid JSON:
{
  "questions": [
    {
      "id": "1",
      "question": "Question text here?",
      "category": "Fundamentals"
    },
    ...
  ]
}

5. Use ONLY these exact category names: "Fundamentals", "Experience-based", "System/Architecture", "Behavioral", "Bonus/Deep-dive"`;
    }

    /**
     * User prompt with the resume content
     */
    private static getUserPrompt(resumeText: string): string {
        return `Analyze the following resume and generate 20 interview questions:

RESUME:
${resumeText}

Generate the questions now in the specified JSON format.`;
    }

    /**
     * Get the expected categories
     */
    static getCategories(): QuestionCategory[] {
        return [
            'Fundamentals',
            'Experience-based',
            'System/Architecture',
            'Behavioral',
            'Bonus/Deep-dive',
        ];
    }
}
