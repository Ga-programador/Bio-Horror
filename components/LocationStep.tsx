import React from 'react';

interface StartScreenProps {
  onStartGame: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  return (
    <div className="text-center animate-fadeIn flex flex-col items-center max-w-2xl">
      <h1 className="text-6xl md:text-8xl font-orbitron font-black text-glow mb-4">
        Cyber-Terror 2099
      </h1>
      <p className="text-lg text-green-400/80 mb-8 max-w-lg">
        A chuva em Neo-Kyoto nunca para. Ela espalha o brilho do neon pelo pavimento rachado, mas não consegue limpar a sujeira. Você está conectado, sem dinheiro e a um mau negócio de se tornar outro fantasma na máquina. Sua jornada começa agora.
      </p>
      <button
        onClick={onStartGame}
        className="font-orbitron text-2xl px-8 py-4 bg-green-500/10 border-2 border-green-400 text-green-400 rounded-sm hover:bg-green-500 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,255,0,0.5)] hover:shadow-[0_0_25px_rgba(0,255,0,0.8)]"
      >
        &gt; INICIAR TRANSMISSÃO
      </button>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default StartScreen;