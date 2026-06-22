import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const plans = await prisma.studyPlan.findMany({
      include: {
        sessions: {
          include: { subject: true },
          orderBy: { date: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(plans);
  } catch {
    return NextResponse.json({ error: "Failed to fetch study plans" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { startDate, endDate } = body;

    const plan = await prisma.studyPlan.create({
      data: {
        title: "AI-Generated Study Plan",
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        userId: "default-user",
      },
    });

    return NextResponse.json(plan, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create study plan" }, { status: 500 });
  }
}
