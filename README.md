# Resume Interview Question Generator

An AI-powered web application that analyzes your resume and generates personalized interview questions using Google Gemini AI.

## Features

- 📄 **Multi-format Support**: Upload PDF, DOCX, or TXT resume files
- 🤖 **AI-Powered Analysis**: Leverages Google Gemini to generate relevant questions
- 📊 **Categorized Questions**: 20 questions across 5 categories:
  - Fundamentals (4 questions)
  - Experience-based (5 questions)
  - System/Architecture (4 questions)
  - Behavioral (4 questions)
  - Bonus/Deep-dive (3 questions)
- 📋 **Copy & Download**: Easy copy-to-clipboard and download as TXT
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- ⚡ **Fast Processing**: Client-side file parsing with server-side AI generation

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API
- **File Parsing**: 
  - PDF.js (PDF files)
  - Mammoth (DOCX files)
  - Native File API (TXT files)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   GOOGLE_API_KEY=your_google_gemini_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Upload Your Resume**: Drag and drop or click to select a PDF, DOCX, or TXT file
2. **Wait for Analysis**: The AI will analyze your resume (typically 5-15 seconds)
3. **Review Questions**: Browse through categorized interview questions
4. **Copy or Download**: Use the copy button for individual questions or download all as TXT

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate-questions/
│   │       └── route.ts          # Gemini API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main application page
├── components/
│   ├── FileUploader.tsx          # File upload component
│   ├── LoadingState.tsx          # Loading animation
│   └── QuestionsList.tsx         # Questions display
├── types/
│   └── index.ts                  # TypeScript definitions
└── utils/
    ├── geminiClient.ts           # API client wrapper
    ├── promptBuilder.ts          # Prompt engineering
    └── resumeParser.ts           # File parsing utilities
```

## Key Components

### ResumeParser
Handles parsing of PDF, DOCX, and TXT files client-side with validation.

### PromptBuilder
Constructs optimized prompts for Gemini AI to generate structured interview questions.

### GeminiClient
Wrapper for API calls with error handling and type safety.

### QuestionsList
Displays questions grouped by category with copy and download functionality.

## API Route

**POST** `/api/generate-questions`

Request body:
```json
{
  "resumeText": "string"
}
```

Response:
```json
{
  "questions": [
    {
      "id": "1",
      "question": "Question text?",
      "category": "Fundamentals"
    }
  ]
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOOGLE_API_KEY` | Your Google Gemini API key | Yes |

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

### "Google API key not configured" error
- Ensure `.env.local` exists with a valid `GOOGLE_API_KEY`
- Restart the development server after adding the key

### File parsing errors
- Ensure file size is under 10MB
- Only PDF, DOCX, and TXT formats are supported
- Check that the file contains readable text

### Questions not generating
- Verify your Gemini API key is valid and has quota
- Check browser console for detailed error messages
- Ensure resume has sufficient content for analysis

## License

MIT

## Acknowledgments

- Google Gemini AI for question generation
- PDF.js for PDF parsing
- Mammoth for DOCX parsing
