import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const subjects = await prisma.subject.findMany({
      include: {
        quizzes: { include: { attempts: true } },
        tests: { include: { attempts: true } },
        flashcardDecks: { include: { flashcards: true } },
        studySessions: true,
      },
    });

    const subjectPerformance = subjects.map((subject) => {
      const quizScores = subject.quizzes.flatMap((q) =>
        q.attempts.map((a) => (a.score / a.totalPoints) * 100)
      );
      const testScores = subject.tests.flatMap((t) =>
        t.attempts
          .filter((a) => a.score !== null)
          .map((a) => ((a.score as number) / a.totalScore) * 100)
      );
      const totalFlashcards = subject.flashcardDecks.reduce(
        (sum, d) => sum + d.flashcards.length,
        0
      );
      const masteredFlashcards = subject.flashcardDecks.reduce(
        (sum, d) => sum + d.flashcards.filter((f) => f.mastery >= 4).length,
        0
      );

      return {
        subjectId: subject.id,
        subjectName: subject.name,
        color: subject.color,
        avgQuizScore: quizScores.length
          ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
          : 0,
        avgTestScore: testScores.length
          ? Math.round(testScores.reduce((a, b) => a + b, 0) / testScores.length)
          : 0,
        studyHours: subject.studySessions.filter((s) => s.completed).length,
        flashcardMastery: totalFlashcards
          ? Math.round((masteredFlashcards / totalFlashcards) * 100)
          : 0,
      };
    });

    const overallScore = subjectPerformance.length
      ? Math.round(
          subjectPerformance.reduce(
            (sum, s) => sum + (s.avgQuizScore + s.avgTestScore + s.flashcardMastery) / 3,
            0
          ) / subjectPerformance.length
        )
      : 0;

    return NextResponse.json({
      subjectPerformance,
      quizScoreTrend: [],
      testScoreTrend: [],
      studyHoursTrend: [],
      difficultyBreakdown: [],
      overallScore,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
