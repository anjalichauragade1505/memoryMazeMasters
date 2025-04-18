
import React, { useState } from 'react';
import GameBoard from '@/components/GameBoard';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [level, setLevel] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-purple-600">Memory Maze Masters</h1>
        {!gameStarted ? (
          <div className="text-center">
            <Button 
              onClick={() => setGameStarted(true)}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl text-xl hover:opacity-90 transition-opacity"
            >
              Start Game
            </Button>
          </div>
        ) : (
          <GameBoard level={level} />
        )}
      </div>
    </div>
  );
};

export default Index;
