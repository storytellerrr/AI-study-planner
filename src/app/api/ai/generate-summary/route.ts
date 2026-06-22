import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { generateSummary } from "@/lib/ai/openai";

export async function POST(request: NextRequest) {
  try {
    const { content, title, subjectId } = await request.json();

    if (!content || !title || !subjectId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const summary = await generateSummary(content, title);

    const note = await prisma.note.create({
      data: {
        title: `Summary: ${title}`,
        content: summary,
        type: "AI_SUMMARY",
        subjectId,
        userId: "default-user",
      },
    });

    return NextResponse.json(note, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
