import React from 'react';

interface SceneImageProps {
  image: string;
}

const SceneImage: React.FC<SceneImageProps> = ({ image }) => {
  return (
    <div className="w-full h-full border-2 border-green-400/30 p-2 bg-black/30 animate-image-load shadow-[0_0_20px_rgba(0,255,0,0.3)]">
        <img 
            key={image} // Force re-render on image change for animation
            src={image} 
            alt="Scene from the game"
            className="w-full h-full object-cover"
        />
        <style>{`
            @keyframes image-load {
                from { opacity: 0.3; filter: saturate(0); }
                to { opacity: 1; filter: saturate(1); }
            }
            .animate-image-load img {
                animation: image-load 1s ease-in-out forwards;
            }
        `}</style>
    </div>
  );
};

export default SceneImage;
