import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="text-center flex flex-col items-center space-y-4">
       <div className="font-orbitron text-3xl text-green-400 text-glow">
            <p className="glitch" data-text="PROCESSANDO...">PROCESSANDO...</p>
       </div>
       <p className="text-green-400/70">Roteando pela rede de dados...</p>
      <style>{`
        .glitch {
          position: relative;
        }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
          overflow: hidden;
        }
        .glitch::before {
          left: 2px;
          text-shadow: -2px 0 red;
          animation: glitch-anim-1 2s infinite linear alternate-reverse;
        }
        .glitch::after {
          left: -2px;
          text-shadow: -2px 0 blue;
          animation: glitch-anim-2 2s infinite linear alternate-reverse;
        }
        @keyframes glitch-anim-1 {
          0% { clip-path: inset(45% 0 50% 0); } 100% { clip-path: inset(20% 0 15% 0); }
        }
        @keyframes glitch-anim-2 {
          0% { clip-path: inset(10% 0 85% 0); } 100% { clip-path: inset(60% 0 5% 0); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;