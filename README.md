# StudyAI - AI-Powered Study Planner

An intelligent study planning application built with Next.js, powered by AI to help students organize their learning, generate study materials, and track progress.

## Features

- **AI Study Assistant** - Chat with an AI tutor for explanations, study tips, and concept clarification
- **Quiz Generation** - AI-generated multiple-choice quizzes on any topic with instant scoring
- **Flashcard Generation** - Create flashcard decks from topics or uploaded content with spaced repetition
- **PDF Upload & Notes** - Upload PDFs for text extraction, create personal/teacher notes, and generate AI summaries
- **Subject Management** - Organize subjects with difficulty levels (Easy/Medium/Hard/Expert)
- **Weekly Study Plans** - AI-generated personalized study schedules based on goals and preferences
- **Written Tests** - AI-generated written/essay tests with automatic AI-powered grading
- **Performance Analytics** - Track quiz scores, test results, study hours, and flashcard mastery

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: SQLite via [Prisma ORM](https://www.prisma.io/)
- **AI**: [OpenAI API](https://platform.openai.com/) (GPT-4o-mini)
- **PDF Parsing**: pdf-parse
- **Validation**: Zod
- **Icons**: react-icons (Lucide)

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- OpenAI API key (for AI features)

### Installation

```bash
# Clone the repository
git clone https://github.com/storytellerrr/AI-study-planner.git
cd AI-study-planner

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your OpenAI API key

# Initialize the database
npx prisma db push
npx prisma generate

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── ai/                   # AI endpoints
│   │   │   ├── chat/             # AI chat assistant
│   │   │   ├── generate-quiz/    # Quiz generation
│   │   │   ├── generate-flashcards/ # Flashcard generation
│   │   │   ├── generate-summary/ # Summary generation
│   │   │   └── generate-test/    # Test generation
│   │   ├── analytics/            # Performance analytics
│   │   ├── notes/                # Notes CRUD
│   │   ├── subjects/             # Subjects CRUD
│   │   ├── study-plan/           # Study plan management
│   │   └── upload/               # PDF upload & parsing
│   ├── analytics/                # Analytics page
│   ├── dashboard/                # Dashboard page
│   ├── flashcards/               # Flashcards page
│   ├── notes/                    # Notes page
│   ├── quizzes/                  # Quizzes page
│   ├── settings/                 # Settings page
│   ├── study-plan/               # Study plan page
│   ├── subjects/                 # Subjects page
│   └── tests/                    # Written tests page
├── components/                   # React components
│   ├── ai-assistant/             # Chat window
│   ├── analytics/                # Charts & performance views
│   ├── dashboard/                # Stats cards, progress charts
│   ├── flashcards/               # Flashcard viewer, generator
│   ├── layout/                   # Sidebar, header, main layout
│   ├── notes/                    # Note card, editor
│   ├── quizzes/                  # Quiz card, generator
│   ├── study-plan/               # Weekly plan, generator
│   ├── subjects/                 # Subject card, create form
│   ├── tests/                    # Test card, generator, taker
│   ├── ui/                       # Base UI components
│   └── upload/                   # PDF uploader
├── hooks/                        # Custom React hooks
├── lib/                          # Utility libraries
│   ├── ai/                       # OpenAI integration
│   ├── pdf/                      # PDF parser
│   ├── db.ts                     # Prisma client
│   ├── utils.ts                  # Helper functions
│   └── validators.ts             # Zod schemas
└── types/                        # TypeScript type definitions
```

## Database Schema

The app uses SQLite with Prisma ORM. Key models:

- **User** - User profiles
- **Subject** - Subjects with difficulty levels
- **StudyPlan / StudySession** - Weekly study schedules
- **Quiz / QuizQuestion / QuizAttempt** - Quiz system
- **FlashcardDeck / Flashcard** - Flashcard system with mastery tracking
- **Note** - Personal, teacher, AI summary, and PDF extract notes
- **Test / TestQuestion / TestAttempt** - Written test system
- **WeeklyGoal** - Study hour targets per subject
- **ChatMessage** - AI assistant conversation history

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

## License

MIT
