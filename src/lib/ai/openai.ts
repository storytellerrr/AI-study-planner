import OpenAI from "openai";

let _openai: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (!_openai) {
    _openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || "placeholder",
    });
  }
  return _openai;
}

export default getOpenAI;

export async function chatCompletion(
  messages: { role: "system" | "user" | "assistant"; content: string }[],
  options?: { temperature?: number; maxTokens?: number }
) {
  const openai = getOpenAI();
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    temperature: options?.temperature ?? 0.7,
    max_tokens: options?.maxTokens ?? 2000,
  });

  return response.choices[0]?.message?.content ?? "";
}

export async function generateQuizQuestions(
  topic: string,
  questionCount: number,
  difficulty: string
) {
  const prompt = `Generate ${questionCount} multiple-choice quiz questions about "${topic}" at ${difficulty} difficulty level.

Return a JSON array with this exact format:
[
  {
    "question": "The question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Brief explanation of the correct answer"
  }
]

Only return valid JSON, no other text.`;

  const response = await chatCompletion([
    { role: "system", content: "You are an educational quiz generator. Always respond with valid JSON." },
    { role: "user", content: prompt },
  ]);

  return JSON.parse(response);
}

export async function generateFlashcards(
  topic: string,
  cardCount: number,
  content?: string
) {
  const contextInfo = content
    ? `\n\nUse this source material:\n${content}`
    : "";

  const prompt = `Generate ${cardCount} flashcards about "${topic}".${contextInfo}

Return a JSON array with this exact format:
[
  {
    "front": "Question or term on the front of the card",
    "back": "Answer or definition on the back of the card"
  }
]

Only return valid JSON, no other text.`;

  const response = await chatCompletion([
    { role: "system", content: "You are an educational flashcard generator. Always respond with valid JSON." },
    { role: "user", content: prompt },
  ]);

  return JSON.parse(response);
}

export async function generateSummary(content: string, title: string) {
  const prompt = `Summarize the following content into clear, concise study notes. Use bullet points, headings, and key takeaways.

Title: ${title}
Content: ${content}`;

  return chatCompletion([
    { role: "system", content: "You are an expert at creating concise, well-structured study summaries." },
    { role: "user", content: prompt },
  ]);
}

export async function generateTestQuestions(
  topic: string,
  questionCount: number,
  questionTypes: string[]
) {
  const prompt = `Generate ${questionCount} test questions about "${topic}" using these question types: ${questionTypes.join(", ")}.

Return a JSON array with this exact format:
[
  {
    "question": "The question text",
    "type": "WRITTEN|SHORT_ANSWER|ESSAY",
    "rubric": "Grading criteria and expected key points",
    "maxScore": 10
  }
]

Only return valid JSON, no other text.`;

  const response = await chatCompletion([
    { role: "system", content: "You are an educational test question generator. Always respond with valid JSON." },
    { role: "user", content: prompt },
  ]);

  return JSON.parse(response);
}

export async function evaluateTestAnswer(
  question: string,
  answer: string,
  rubric: string,
  maxScore: number
) {
  const prompt = `Evaluate this test answer:

Question: ${question}
Student's Answer: ${answer}
Rubric: ${rubric}
Max Score: ${maxScore}

Return a JSON object:
{
  "score": <number>,
  "feedback": "Detailed feedback explaining the score"
}

Only return valid JSON, no other text.`;

  const response = await chatCompletion([
    { role: "system", content: "You are a fair and thorough academic evaluator. Always respond with valid JSON." },
    { role: "user", content: prompt },
  ]);

  return JSON.parse(response);
}

export async function chatWithAssistant(
  message: string,
  history: { role: "user" | "assistant"; content: string }[],
  context?: string
) {
  const systemMessage = `You are an AI study assistant. Help students with their studies by:
- Explaining concepts clearly
- Suggesting study strategies
- Answering subject-related questions
- Providing motivation and study tips
${context ? `\nContext: ${context}` : ""}`;

  const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
    { role: "system", content: systemMessage },
    ...history,
    { role: "user", content: message },
  ];

  return chatCompletion(messages);
}
