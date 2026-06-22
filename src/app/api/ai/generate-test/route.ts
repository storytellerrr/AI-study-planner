import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { generateTestQuestions } from "@/lib/ai/openai";
import { testGenerateSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subjectId, topic, questionCount, questionTypes, timeLimit } =
      testGenerateSchema.parse(body);

    const questions = await generateTestQuestions(topic, questionCount, questionTypes);

    const test = await prisma.test.create({
      data: {
        title: `${topic} Test`,
        subjectId,
        timeLimit: timeLimit ?? null,
        questions: {
          create: questions.map((q: { question: string; type: string; rubric: string; maxScore: number }) => ({
            question: q.question,
            type: q.type,
            rubric: q.rubric,
            maxScore: q.maxScore,
          })),
        },
      },
      include: { questions: true },
    });

    return NextResponse.json(test, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate test" },
      { status: 500 }
    );
  }
}
