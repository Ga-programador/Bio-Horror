import React, { useState, useCallback } from 'react';
import { GameState, Scene } from './types';
import { getStoryUpdate, generateImage } from './services/geminiService';

import StartScreen from './components/LocationStep';
import LoadingScreen from './components/ConfirmationStep';
import GameOverScreen from './components/InProgressStep';
import GameInterface from './components/BookingPanel';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [storyHistory, setStoryHistory] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const processGameTurn = useCallback(async (choice: string) => {
    setError(null);
    setGameState('LOADING');

    const newHistory = [...storyHistory, `Eu escolhi: ${choice}.`];

    try {
      const storyUpdate = await getStoryUpdate(newHistory, choice);
      const image = await generateImage(storyUpdate.imagePrompt);

      const newScene: Scene = {
        narrative: storyUpdate.narrative,
        choices: storyUpdate.choices,
        image: `data:image/png;base64,${image}`,
      };

      setCurrentScene(newScene);
      setStoryHistory([...newHistory, newScene.narrative]);
      
      if (storyUpdate.choices.includes('Recomeçar')) {
        setGameState('GAME_OVER');
      } else {
        setGameState('PLAYING');
      }
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro crítico no fluxo de dados. A simulação está instável.');
      setGameState('GAME_OVER');
    }
  }, [storyHistory]);

  const handleStartGame = useCallback(() => {
    setStoryHistory([]);
    setCurrentScene(null);
    processGameTurn("Começar a história.");
  }, [processGameTurn]);

  const handleChoice = (choice: string) => {
    if (choice === 'Recomeçar') {
      handleStartGame();
    } else {
      processGameTurn(choice);
    }
  };

  const renderGameState = () => {
    switch (gameState) {
      case 'START':
        return <StartScreen onStartGame={handleStartGame} />;
      case 'LOADING':
        return <LoadingScreen />;
      case 'PLAYING':
        return currentScene && <GameInterface scene={currentScene} onChoice={handleChoice} />;
      case 'GAME_OVER':
        return <GameOverScreen onRestart={handleStartGame} error={error} finalNarrative={currentScene?.narrative} />;
      default:
        return <StartScreen onStartGame={handleStartGame} />;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white scanlines vignette">
      <main className="h-full w-full flex items-center justify-center p-4">
        {renderGameState()}
      </main>
    </div>
  );
};

export default App;