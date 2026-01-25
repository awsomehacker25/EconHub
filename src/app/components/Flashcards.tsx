import { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, RotateCcw, Check, X, Shuffle } from 'lucide-react';

interface Flashcard {
  id: string;
  front: string;
  back: string;
}

interface FlashcardsProps {
  cards: Flashcard[];
  title: string;
  onBack?: () => void;
}

export default function Flashcards({ cards, title, onBack }: FlashcardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledCards, setShuffledCards] = useState(cards);
  const [knownCards, setKnownCards] = useState<Set<string>>(new Set());
  const [unknownCards, setUnknownCards] = useState<Set<string>>(new Set());

  const currentCard = shuffledCards[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < shuffledCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(shuffledCards.length - 1);
    }
  };

  const handleKnown = () => {
    setKnownCards(new Set([...knownCards, currentCard.id]));
    unknownCards.delete(currentCard.id);
    setUnknownCards(new Set(unknownCards));
    handleNext();
  };

  const handleUnknown = () => {
    setUnknownCards(new Set([...unknownCards, currentCard.id]));
    knownCards.delete(currentCard.id);
    setKnownCards(new Set(knownCards));
    handleNext();
  };

  const handleShuffle = () => {
    const shuffled = [...shuffledCards].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleReset = () => {
    setKnownCards(new Set());
    setUnknownCards(new Set());
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const progress = ((currentIndex + 1) / shuffledCards.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">{title}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShuffle}
              className="px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
            >
              <Shuffle className="size-4" />
              Shuffle
            </button>
            <button
              onClick={handleReset}
              className="px-3 py-2 border border-border rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
            >
              <RotateCcw className="size-4" />
              Reset
            </button>
          </div>
        </div>
        
        {/* Progress */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            Card {currentIndex + 1} of {shuffledCards.length}
          </span>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-green-600">Known: {knownCards.size}</span>
            <span className="text-red-600">Learning: {unknownCards.size}</span>
          </div>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Flashcard */}
      <div className="relative mb-6" style={{ perspective: '1000px' }}>
        <div
          onClick={handleFlip}
          className="relative cursor-pointer"
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 0.6s',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front */}
          <div
            className="bg-card border-2 border-border rounded-xl p-12 min-h-[400px] flex items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <div className="text-center">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-6">
                Question
              </div>
              <p className="text-2xl text-foreground font-medium leading-relaxed">
                {currentCard.front}
              </p>
              <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground">
                <Eye className="size-4" />
                <span className="text-sm">Click to reveal answer</span>
              </div>
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute top-0 left-0 w-full bg-primary/5 border-2 border-primary rounded-xl p-12 min-h-[400px] flex items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="text-center">
              <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full mb-6">
                Answer
              </div>
              <p className="text-2xl text-foreground font-medium leading-relaxed">
                {currentCard.back}
              </p>
              <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground">
                <Eye className="size-4" />
                <span className="text-sm">Click to see question</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        {/* Know/Don't Know buttons (only show when flipped) */}
        {isFlipped && (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleUnknown}
              className="px-6 py-4 bg-red-50 border-2 border-red-200 text-red-700 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2 font-semibold"
            >
              <X className="size-5" />
              Still Learning
            </button>
            <button
              onClick={handleKnown}
              className="px-6 py-4 bg-green-50 border-2 border-green-200 text-green-700 rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center gap-2 font-semibold"
            >
              <Check className="size-5" />
              Know It!
            </button>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
          >
            <ChevronLeft className="size-4" />
            Previous
          </button>

          <button
            onClick={handleFlip}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Eye className="size-4" />
            {isFlipped ? 'Show Question' : 'Show Answer'}
          </button>

          <button
            onClick={handleNext}
            className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
          >
            Next
            <ChevronRight className="size-4" />
          </button>
        </div>

        {onBack && (
          <div className="text-center pt-4">
            <button
              onClick={onBack}
              className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
            >
              Back to Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
