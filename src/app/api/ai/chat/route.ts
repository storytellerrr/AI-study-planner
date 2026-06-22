import { NextRequest, NextResponse } from "next/server";
import { chatWithAssistant } from "@/lib/ai/openai";
import { chatMessageSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, context } = chatMessageSchema.parse(body);

    const reply = await chatWithAssistant(message, [], context);

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: 500 }
    );
  }
}
