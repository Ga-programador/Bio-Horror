import React from 'react';
import { Scene } from '../types';
import SceneImage from './MapBackground';
import StoryContent from './RideSelectionStep';


interface GameInterfaceProps {
  scene: Scene;
  onChoice: (choice: string) => void;
}

const GameInterface: React.FC<GameInterfaceProps> = ({ scene, onChoice }) => {
  return (
    <div className="w-full h-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 p-4">
        <div className="h-[40vh] md:h-full flex items-center justify-center">
            <SceneImage image={scene.image} />
        </div>
        <div className="h-[60vh] md:h-full flex items-center justify-center">
            <StoryContent narrative={scene.narrative} choices={scene.choices} onChoice={onChoice} />
        </div>
    </div>
  );
};

export default GameInterface;
