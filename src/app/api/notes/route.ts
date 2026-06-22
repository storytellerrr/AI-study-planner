import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { noteSchema } from "@/lib/validators";

export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      include: { subject: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(notes);
  } catch {
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = noteSchema.parse(body);
    const note = await prisma.note.create({
      data: {
        ...validated,
        userId: "default-user",
      },
    });
    return NextResponse.json(note, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create note" }, { status: 400 });
  }
}
