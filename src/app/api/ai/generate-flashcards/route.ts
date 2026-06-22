import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { generateFlashcards } from "@/lib/ai/openai";
import { flashcardGenerateSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subjectId, topic, cardCount, content } = flashcardGenerateSchema.parse(body);

    const cards = await generateFlashcards(topic, cardCount, content);

    const deck = await prisma.flashcardDeck.create({
      data: {
        title: `${topic} Flashcards`,
        subjectId,
        userId: "default-user",
        flashcards: {
          create: cards.map((c: { front: string; back: string }) => ({
            front: c.front,
            back: c.back,
          })),
        },
      },
      include: { flashcards: true },
    });

    return NextResponse.json(deck, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate flashcards" },
      { status: 500 }
    );
  }
}
