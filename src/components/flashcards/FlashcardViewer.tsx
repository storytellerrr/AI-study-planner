"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { LuRotateCcw, LuChevronLeft, LuChevronRight, LuCheck, LuX } from "react-icons/lu";

interface FlashcardViewerProps {
  cards: { id: string; front: string; back: string; mastery: number }[];
  onRate: (cardId: string, correct: boolean) => void;
}

export default function FlashcardViewer({ cards, onRate }: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const currentCard = cards[currentIndex];
  if (!currentCard) return null;

  const goNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFlipped(false);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setFlipped(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-sm text-gray-500">
        Card {currentIndex + 1} of {cards.length}
      </p>

      <Card
        className="flex min-h-[250px] w-full max-w-lg cursor-pointer items-center justify-center text-center transition-all hover:shadow-lg"
        onClick={() => setFlipped(!flipped)}
      >
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-gray-400">
            {flipped ? "Answer" : "Question"}
          </p>
          <p className="text-lg font-medium text-gray-900">
            {flipped ? currentCard.back : currentCard.front}
          </p>
          {!flipped && (
            <p className="mt-4 text-xs text-gray-400">Click to reveal answer</p>
          )}
        </div>
      </Card>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={goPrev} disabled={currentIndex === 0}>
          <LuChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => setFlipped(!flipped)}>
          <LuRotateCcw className="h-4 w-4" />
        </Button>
        {flipped && (
          <>
            <Button
              variant="danger"
              size="sm"
              onClick={() => { onRate(currentCard.id, false); goNext(); }}
            >
              <LuX className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700"
              onClick={() => { onRate(currentCard.id, true); goNext(); }}
            >
              <LuCheck className="h-4 w-4" />
            </Button>
          </>
        )}
        <Button variant="outline" size="sm" onClick={goNext} disabled={currentIndex === cards.length - 1}>
          <LuChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
