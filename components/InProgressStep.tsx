import React from 'react';

interface GameOverScreenProps {
  onRestart: () => void;
  error: string | null;
  finalNarrative?: string;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ onRestart, error, finalNarrative }) => {
  return (
    <div className="text-center animate-fadeIn flex flex-col items-center max-w-2xl bg-black/50 p-8 border border-red-500/50">
      <h1 className="text-7xl font-orbitron font-black text-red-500 mb-4" style={{textShadow: '0 0 10px red'}}>
        TRANSMISSÃO ENCERRADA
      </h1>
      <div className="text-lg text-gray-300 mb-8 max-w-lg space-y-4">
        {error ? (
          <p className="text-red-400">{error}</p>
        ) : (
          <p>{finalNarrative || 'Seu sinal foi perdido na estática.'}</p>
        )}
      </div>
      <button
        onClick={onRestart}
        className="font-orbitron text-xl px-8 py-3 bg-red-500/10 border-2 border-red-400 text-red-400 rounded-sm hover:bg-red-500 hover:text-black transition-all duration-300"
      >
        &gt; REINICIAR SEQUÊNCIA
      </button>
       <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default GameOverScreen;