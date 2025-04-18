
import React, { useState, useEffect } from 'react';
import { Card } from './Card';
import { Button } from '@/components/ui/button';

interface Card {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const GameBoard = ({ level }: { level: number }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);

  const generateCards = (level: number) => {
    const pairs = level * 2 + 4; // Increases pairs with level
    const values = '🎮🎲🎯🎪🎨🎭🎪🎯🎲🎮🎨🎭'.slice(0, pairs);
    const cardPairs = [...values, ...values];
    return cardPairs
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));
  };

  useEffect(() => {
    setCards(generateCards(level));
  }, [level]);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2) return;
    if (cards[id].isMatched || cards[id].isFlipped) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);
    setFlippedCards([...flippedCards, id]);

    if (flippedCards.length === 1) {
      setMoves(moves + 1);
      if (cards[flippedCards[0]].value === cards[id].value) {
        newCards[flippedCards[0]].isMatched = true;
        newCards[id].isMatched = true;
        setMatches(matches + 1);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          newCards[flippedCards[0]].isFlipped = false;
          newCards[id].isFlipped = false;
          setCards(newCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex justify-between items-center">
        <div className="text-purple-600 font-bold">Level: {level}</div>
        <div className="text-purple-600">Moves: {moves}</div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card
            key={card.id}
            value={card.value}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default GameBoard;
