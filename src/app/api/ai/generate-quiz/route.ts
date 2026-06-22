import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { generateQuizQuestions } from "@/lib/ai/openai";
import { quizGenerateSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subjectId, topic, questionCount, difficulty } = quizGenerateSchema.parse(body);

    const questions = await generateQuizQuestions(topic, questionCount, difficulty);

    const quiz = await prisma.quiz.create({
      data: {
        title: `${topic} Quiz`,
        subjectId,
        questions: {
          create: questions.map((q: { question: string; options: string[]; correctAnswer: number; explanation?: string }) => ({
            question: q.question,
            options: JSON.stringify(q.options),
            correctAnswer: q.correctAnswer,
            explanation: q.explanation ?? null,
          })),
        },
      },
      include: { questions: true },
    });

    return NextResponse.json(quiz, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate quiz" },
      { status: 500 }
    );
  }
}
