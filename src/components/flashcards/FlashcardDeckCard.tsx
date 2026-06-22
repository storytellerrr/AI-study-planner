"use client";

import { Card } from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import { LuLayers, LuPlay } from "react-icons/lu";
import Link from "next/link";

interface FlashcardDeckCardProps {
  id: string;
  title: string;
  subjectName: string;
  cardCount: number;
  masteredCount: number;
  subjectColor: string;
}

export default function FlashcardDeckCard({
  id,
  title,
  subjectName,
  cardCount,
  masteredCount,
  subjectColor,
}: FlashcardDeckCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: subjectColor + "20" }}
        >
          <LuLayers className="h-5 w-5" style={{ color: subjectColor }} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">
            {subjectName} &middot; {cardCount} cards
          </p>
        </div>
      </div>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-gray-500">
          <span>Mastered</span>
          <span>{masteredCount}/{cardCount}</span>
        </div>
        <ProgressBar value={masteredCount} max={cardCount} />
      </div>
      <div className="mt-4">
        <Link href={`/flashcards/${id}`}>
          <Button size="sm" variant="outline" className="w-full gap-2">
            <LuPlay className="h-4 w-4" /> Study Cards
          </Button>
        </Link>
      </div>
    </Card>
  );
}
