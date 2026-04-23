export interface InterviewQuestion {
    id: string;
    question: string;
    category: QuestionCategory;
}

export type QuestionCategory =
    | 'Fundamentals'
    | 'Experience-based'
    | 'System/Architecture'
    | 'Behavioral'
    | 'Bonus/Deep-dive';

export interface GroupedQuestions {
    [key: string]: InterviewQuestion[];
}

export interface ParsedResume {
    text: string;
    fileName: string;
    fileType: string;
}

export interface GenerateQuestionsRequest {
    resumeText: string;
}

export interface GenerateQuestionsResponse {
    questions: InterviewQuestion[];
    error?: string;
}
